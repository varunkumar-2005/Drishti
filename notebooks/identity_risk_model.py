from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import IsolationForest
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


RESOURCE_DEPARTMENT_MAP = {
    "HRIS": ["HR", "Compliance", "Executive", "IT"],
    "GL_System": ["Finance", "Compliance", "Executive"],
    "Customer_Vault": ["Sales", "Support", "Executive", "Security"],
    "PROD_DB": ["Engineering", "IT", "Security", "Support"],
    "Admin_Console": ["IT", "Security", "Executive", "Operations"],
    "SIEM": ["Security", "IT", "Compliance"],
    "Data_Lake": ["Finance", "Engineering", "Marketing", "Compliance"],
    "BI_Tool": ["Finance", "Sales", "Marketing", "Operations"],
    "File_Share": ["Operations", "Support", "Legal", "Marketing"],
    "Email_Archive": ["Legal", "Compliance", "Executive", "HR"],
}

SENSITIVE_SYSTEMS = {"ADMIN_SYS", "PROD_DB", "SIEM", "AWS_IAM", "Azure_AD", "Okta"}
PRIVILEGE_MAP = {"user": 1, "power-user": 2, "admin": 3, "service-account": 2}


def normalize_score(series: pd.Series) -> pd.Series:
    values = series.astype(float)
    spread = values.max() - values.min()
    if spread == 0:
        return pd.Series(np.repeat(50.0, len(values)), index=series.index)
    return ((values - values.min()) / spread) * 100


def level_from_score(score: float) -> str:
    if score >= 80:
        return "Critical"
    if score >= 65:
        return "High"
    if score >= 45:
        return "Medium"
    return "Low"


def build_user_features(users: pd.DataFrame, events: pd.DataFrame) -> pd.DataFrame:
    users = users.copy()
    events = events.copy()

    users["hire_date"] = pd.to_datetime(users["hire_date"], errors="coerce")
    events["timestamp"] = pd.to_datetime(events["timestamp"], errors="coerce")
    events["hour"] = events["timestamp"].dt.hour.fillna(0).astype(int)
    events["is_off_hours"] = (
        events["time_classification"].isin(["unusual_hours", "night", "weekend"])
        | (events["hour"] < 7)
        | (events["hour"] >= 20)
    ).astype(int)
    events["is_failure"] = (events["status"] == "failure").astype(int)
    events["is_export"] = (events["action"] == "export_data").astype(int)
    events["is_admin_action"] = (events["action"] == "admin_operation").astype(int)
    events["is_high_sensitivity"] = (events["resource_sensitivity"] == "high").astype(int)

    department_lookup = users.set_index("user_id")["department"].to_dict()
    events["department"] = events["user_id"].map(department_lookup)
    events["cross_department_access"] = events.apply(
        lambda row: int(
            row["resource"] in RESOURCE_DEPARTMENT_MAP
            and row["department"] not in RESOURCE_DEPARTMENT_MAP[row["resource"]]
        ),
        axis=1,
    )

    user_agg = (
        events.groupby("user_id")
        .agg(
            total_events=("user_id", "size"),
            off_hours_events=("is_off_hours", "sum"),
            failed_events=("is_failure", "sum"),
            export_events=("is_export", "sum"),
            admin_events=("is_admin_action", "sum"),
            high_sensitivity_events=("is_high_sensitivity", "sum"),
            cross_department_events=("cross_department_access", "sum"),
            unique_resources=("resource", "nunique"),
            unique_actions=("action", "nunique"),
            last_event=("timestamp", "max"),
        )
        .reset_index()
    )

    features = users.merge(user_agg, on="user_id", how="left")
    features["systems_count"] = features["systems_access"].fillna("").str.split("|").str.len()
    features["sensitive_systems_count"] = features["systems_access"].fillna("").apply(
        lambda value: sum(system in SENSITIVE_SYSTEMS for system in value.split("|") if system)
    )
    features["privilege_numeric"] = features["privilege_level"].map(PRIVILEGE_MAP).fillna(1)
    features["is_active_flag"] = features["is_active"].astype(str).str.lower().eq("true").astype(int)
    features["tenure_days"] = (
        pd.Timestamp("today").normalize() - features["hire_date"]
    ).dt.days.fillna(0)

    fill_cols = [
        "total_events",
        "off_hours_events",
        "failed_events",
        "export_events",
        "admin_events",
        "high_sensitivity_events",
        "cross_department_events",
        "unique_resources",
        "unique_actions",
    ]
    features[fill_cols] = features[fill_cols].fillna(0)
    return features


def build_rule_score(features: pd.DataFrame) -> pd.Series:
    score = (
        features["days_inactive"].fillna(0).clip(0, 90) * 0.45
        + features["privilege_numeric"] * 10
        + features["systems_count"].clip(0, 8) * 3.5
        + features["sensitive_systems_count"].clip(0, 6) * 4
        + features["off_hours_events"].clip(0, 10) * 2.4
        + features["high_sensitivity_events"].clip(0, 10) * 2.8
        + features["export_events"].clip(0, 6) * 5
        + features["admin_events"].clip(0, 6) * 4
        + features["failed_events"].clip(0, 6) * 3
        + features["cross_department_events"].clip(0, 8) * 3.5
    )

    score += np.where(
        (features["privilege_level"] == "admin") & (features["days_inactive"].fillna(0) >= 30),
        12,
        0,
    )
    score += np.where(
        (features["privilege_level"] == "service-account") & (features["days_inactive"].fillna(0) >= 25),
        10,
        0,
    )
    score += np.where(features["is_active_flag"] == 0, 15, 0)

    return score.clip(0, 100)


def fit_user_model(features: pd.DataFrame) -> pd.Series:
    numeric_features = [
        "days_inactive",
        "systems_count",
        "sensitive_systems_count",
        "privilege_numeric",
        "tenure_days",
        "total_events",
        "off_hours_events",
        "failed_events",
        "export_events",
        "admin_events",
        "high_sensitivity_events",
        "cross_department_events",
        "unique_resources",
        "unique_actions",
    ]
    categorical_features = ["department", "job_title", "privilege_level"]

    preprocessor = ColumnTransformer(
        transformers=[
            (
                "num",
                Pipeline(
                    steps=[
                        ("imputer", SimpleImputer(strategy="median")),
                        ("scaler", StandardScaler()),
                    ]
                ),
                numeric_features,
            ),
            (
                "cat",
                Pipeline(
                    steps=[
                        ("imputer", SimpleImputer(strategy="most_frequent")),
                        ("encoder", OneHotEncoder(handle_unknown="ignore")),
                    ]
                ),
                categorical_features,
            ),
        ]
    )

    matrix = preprocessor.fit_transform(features[numeric_features + categorical_features])
    model = IsolationForest(
        n_estimators=300,
        contamination=0.18,
        random_state=42,
    )
    model.fit(matrix)
    raw_scores = pd.Series(-model.score_samples(matrix), index=features.index)
    return normalize_score(raw_scores)


def build_recommendation(row: pd.Series) -> str:
    actions = []
    if row["days_inactive"] >= 45:
        actions.append("disable or suspend dormant access")
    if row["privilege_level"] in {"admin", "power-user"}:
        actions.append("review privileged entitlements")
    if row["cross_department_events"] >= 2:
        actions.append("validate cross-domain business justification")
    if row["export_events"] >= 2 or row["high_sensitivity_events"] >= 3:
        actions.append("inspect sensitive data movement")
    if row["failed_events"] >= 2:
        actions.append("check for credential abuse")
    return "; ".join(actions) if actions else "review recent access pattern with the asset owner"


def build_narrative(row: pd.Series) -> str:
    reasons = []
    if row["days_inactive"] >= 45 and row["privilege_level"] in {"admin", "power-user"}:
        reasons.append("stale privileged identity")
    if row["systems_count"] >= 5:
        reasons.append("broad multi-system access")
    if row["off_hours_events"] >= 2:
        reasons.append("repeated after-hours usage")
    if row["cross_department_events"] >= 2:
        reasons.append("cross-department resource access")
    if row["high_sensitivity_events"] >= 3:
        reasons.append("high-sensitivity resource concentration")
    if row["export_events"] >= 2:
        reasons.append("multiple export actions")
    if row["failed_events"] >= 2:
        reasons.append("failed access attempts")
    if not reasons:
        reasons.append("behavioral anomaly versus peer baseline")
    return ", ".join(reasons)


def make_dashboard_export(scored_users: pd.DataFrame, events: pd.DataFrame) -> dict:
    distribution = (
        scored_users["risk_level"].value_counts()
        .reindex(["Critical", "High", "Medium", "Low"], fill_value=0)
        .to_dict()
    )

    top_users = scored_users.nlargest(12, "risk_score")[
        ["user_id", "username", "department", "job_title", "privilege_level", "risk_score", "risk_level", "narrative", "recommendation"]
    ].to_dict(orient="records")

    trend = (
        events.assign(month=pd.to_datetime(events["timestamp"]).dt.to_period("M").astype(str))
        .groupby("month")
        .size()
        .reset_index(name="event_count")
        .to_dict(orient="records")
    )

    return {
        "summary": {
            "users": int(len(scored_users)),
            "events": int(len(events)),
            "critical_users": int(distribution["Critical"]),
            "high_users": int(distribution["High"]),
            "medium_users": int(distribution["Medium"]),
            "low_users": int(distribution["Low"]),
        },
        "top_users": top_users,
        "risk_distribution": distribution,
        "monthly_event_trend": trend,
    }


def run_pipeline(
    users_path: Path,
    events_path: Path,
    output_dir: Path,
) -> tuple[pd.DataFrame, pd.DataFrame, dict]:
    users = pd.read_csv(users_path)
    events = pd.read_csv(events_path)

    features = build_user_features(users, events)
    features["rule_score"] = build_rule_score(features)
    features["ml_score"] = fit_user_model(features)
    features["risk_score"] = (0.6 * features["rule_score"] + 0.4 * features["ml_score"]).round(2)
    features["risk_level"] = features["risk_score"].apply(level_from_score)
    features["narrative"] = features.apply(build_narrative, axis=1)
    features["recommendation"] = features.apply(build_recommendation, axis=1)

    output_dir.mkdir(parents=True, exist_ok=True)
    features.sort_values("risk_score", ascending=False).to_csv(output_dir / "user_risk_scores.csv", index=False)

    dashboard_export = make_dashboard_export(features, events)
    with open(output_dir / "dashboard_export.json", "w", encoding="utf-8") as handle:
        json.dump(dashboard_export, handle, indent=2)

    return features, events, dashboard_export


if __name__ == "__main__":
    repo_root = Path(__file__).resolve().parents[1]
    data_dir = repo_root / "data"
    users_file = data_dir / "input" / "identity_users.csv"
    events_file = data_dir / "input" / "identity_events.csv"
    artifacts_dir = data_dir / "output"
    results, _, dashboard = run_pipeline(users_file, events_file, artifacts_dir)
    print(results[["user_id", "username", "risk_score", "risk_level"]].sort_values("risk_score", ascending=False).head(10))
    print(json.dumps(dashboard["summary"], indent=2))
