export const kpis = [
  {
    "key": "critical",
    "label": "Critical Risks",
    "value": 16,
    "trend": 18,
    "up": true,
    "spark": [
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16
    ]
  },
  {
    "key": "high",
    "label": "High Risks",
    "value": 34,
    "trend": 12,
    "up": true,
    "spark": [
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34,
      34
    ]
  },
  {
    "key": "medium",
    "label": "Medium Risks",
    "value": 88,
    "trend": 7,
    "up": false,
    "spark": [
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88,
      88
    ]
  },
  {
    "key": "low",
    "label": "Low Risks",
    "value": 162,
    "trend": 5,
    "up": false,
    "spark": [
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162,
      162
    ]
  }
] as const;

export const trendData = [
  {
    "date": "Apr 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "May 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Jun 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Jul 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Aug 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Sep 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Oct 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Nov 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Dec 25",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Jan 26",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Feb 26",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Mar 26",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  },
  {
    "date": "Apr 26",
    "critical": 0,
    "high": 0,
    "medium": 0,
    "low": 0
  }
] as const;

export const riskDistribution = [
  {
    "name": "Cross-Department Resource Access",
    "count": 179,
    "value": 60,
    "color": "var(--cyber)"
  },
  {
    "name": "Repeated After-Hours Usage",
    "count": 112,
    "value": 37,
    "color": "var(--neon)"
  },
  {
    "name": "Behavioral Anomaly Versus Peer Baseline",
    "count": 85,
    "value": 28,
    "color": "var(--high)"
  },
  {
    "name": "High-Sensitivity Resource Concentration",
    "count": 43,
    "value": 14,
    "color": "var(--primary)"
  },
  {
    "name": "Stale Privileged Identity",
    "count": 31,
    "value": 10,
    "color": "var(--critical)"
  },
  {
    "name": "Multiple Export Actions",
    "count": 21,
    "value": 7,
    "color": "var(--high)"
  }
] as const;

export const departments = [
  {
    "name": "Sales",
    "score": 52,
    "critical": 3,
    "trend": 2,
    "level": "High"
  },
  {
    "name": "Legal",
    "score": 51,
    "critical": 0,
    "trend": 1,
    "level": "High"
  },
  {
    "name": "Finance",
    "score": 49,
    "critical": 1,
    "trend": -1,
    "level": "High"
  },
  {
    "name": "Marketing",
    "score": 48,
    "critical": 4,
    "trend": -2,
    "level": "High"
  },
  {
    "name": "Engineering",
    "score": 48,
    "critical": 1,
    "trend": -2,
    "level": "High"
  },
  {
    "name": "Executive",
    "score": 47,
    "critical": 1,
    "trend": -3,
    "level": "High"
  },
  {
    "name": "Security",
    "score": 46,
    "critical": 4,
    "trend": -4,
    "level": "High"
  }
] as const;

export type InvestigationRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  dept: string;
  score: number;
  level: "Critical" | "High" | "Medium" | "Low";
  lastLogin: string;
  systems: string[];
  anomaly: string;
  status: "Open" | "In Review" | "Escalated" | "Triaged";
};

export const investigations: InvestigationRow[] = [
  {
    "id": "USR00036",
    "name": "Nicholas Harris",
    "email": "nicholas.harris@company.com",
    "role": "Analyst - User",
    "dept": "Marketing",
    "score": 100,
    "level": "Critical",
    "lastLogin": "40 days ago",
    "systems": [
      "AD",
      "Azure AD"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Escalated"
  },
  {
    "id": "USR00083",
    "name": "Ryan Thomas",
    "email": "ryan.thomas@company.com",
    "role": "Executive - Service-Account",
    "dept": "Marketing",
    "score": 99.41,
    "level": "Critical",
    "lastLogin": "17 days ago",
    "systems": [
      "VPN",
      "SIEM"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Escalated"
  },
  {
    "id": "USR00126",
    "name": "Mark Patel",
    "email": "mark.patel@company.com",
    "role": "Developer - Admin",
    "dept": "Operations",
    "score": 93.05,
    "level": "Critical",
    "lastLogin": "22 days ago",
    "systems": [
      "ADMIN SYS",
      "AD",
      "Okta",
      "ServiceNow",
      "GCP"
    ],
    "anomaly": "broad multi-system access + cross-department resource access",
    "status": "Escalated"
  },
  {
    "id": "USR00027",
    "name": "Pooja Sullivan",
    "email": "pooja.sullivan@company.com",
    "role": "Lead - Admin",
    "dept": "Support",
    "score": 87.27,
    "level": "Critical",
    "lastLogin": "34 days ago",
    "systems": [
      "VPN",
      "Salesforce",
      "AWS IAM",
      "ADMIN SYS",
      "SIEM",
      "Azure AD",
      "ServiceNow"
    ],
    "anomaly": "broad multi-system access + repeated after-hours usage",
    "status": "Open"
  },
  {
    "id": "USR00295",
    "name": "James Sun",
    "email": "james.sun@company.com",
    "role": "Developer - Service-Account",
    "dept": "Security",
    "score": 87.22,
    "level": "Critical",
    "lastLogin": "53 days ago",
    "systems": [
      "ServiceNow"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Open"
  },
  {
    "id": "USR00125",
    "name": "Kenneth Verma",
    "email": "kenneth.verma@company.com",
    "role": "Coordinator - Admin",
    "dept": "Marketing",
    "score": 85.4,
    "level": "Critical",
    "lastLogin": "43 days ago",
    "systems": [
      "SIEM",
      "AWS IAM",
      "Azure AD",
      "EMAIL",
      "Okta",
      "GCP"
    ],
    "anomaly": "broad multi-system access + repeated after-hours usage",
    "status": "Open"
  },
  {
    "id": "USR00176",
    "name": "Nisha Sharma",
    "email": "nisha.sharma@company.com",
    "role": "Engineer - Admin",
    "dept": "Finance",
    "score": 85.36,
    "level": "Critical",
    "lastLogin": "20 days ago",
    "systems": [
      "Okta",
      "VPN",
      "EMAIL",
      "Azure AD"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Open"
  },
  {
    "id": "USR00288",
    "name": "Arjun Dubois",
    "email": "arjun.dubois@company.com",
    "role": "Analyst - Admin",
    "dept": "Marketing",
    "score": 84.36,
    "level": "Critical",
    "lastLogin": "24 days ago",
    "systems": [
      "ADMIN SYS",
      "EMAIL",
      "Okta",
      "ServiceNow",
      "SIEM",
      "AD",
      "AWS IAM"
    ],
    "anomaly": "broad multi-system access + repeated after-hours usage",
    "status": "Open"
  },
  {
    "id": "USR00187",
    "name": "Joshua Miller",
    "email": "joshua.miller@company.com",
    "role": "Coordinator - Admin",
    "dept": "Sales",
    "score": 83.49,
    "level": "Critical",
    "lastLogin": "37 days ago",
    "systems": [
      "PROD DB",
      "AD",
      "Okta",
      "ADMIN SYS"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Open"
  },
  {
    "id": "USR00015",
    "name": "Sophia White",
    "email": "sophia.white@company.com",
    "role": "Developer - Admin",
    "dept": "Security",
    "score": 83.35,
    "level": "Critical",
    "lastLogin": "24 days ago",
    "systems": [
      "Okta",
      "SIEM",
      "Azure AD",
      "ServiceNow",
      "AWS IAM",
      "VPN",
      "ADMIN SYS"
    ],
    "anomaly": "broad multi-system access + cross-department resource access",
    "status": "Open"
  },
  {
    "id": "USR00035",
    "name": "Nikhil Rao",
    "email": "nikhil.rao@company.com",
    "role": "Lead - Admin",
    "dept": "Executive",
    "score": 82.74,
    "level": "Critical",
    "lastLogin": "56 days ago",
    "systems": [
      "PROD DB",
      "EMAIL",
      "ServiceNow",
      "SIEM",
      "Salesforce",
      "AD"
    ],
    "anomaly": "stale privileged identity + broad multi-system access",
    "status": "Open"
  },
  {
    "id": "USR00088",
    "name": "William Jang",
    "email": "william.jang@company.com",
    "role": "Engineer - Admin",
    "dept": "Engineering",
    "score": 82.02,
    "level": "Critical",
    "lastLogin": "36 days ago",
    "systems": [
      "ServiceNow",
      "VPN",
      "EMAIL",
      "AD"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Open"
  }
];

export const compliance = [
  {
    "name": "NIST AC-2 (Account Management)",
    "score": 52,
    "status": "At Risk",
    "violations": 31
  },
  {
    "name": "ISO 27001 A.9 (Access Control)",
    "score": 56,
    "status": "At Risk",
    "violations": 21
  },
  {
    "name": "GDPR Article 32 (Security Measures)",
    "score": 52,
    "status": "At Risk",
    "violations": 43
  },
  {
    "name": "SOC 2 CC6.1 (Logical Access)",
    "score": 96,
    "status": "Excellent",
    "violations": 2
  }
] as const;

export const alerts = [
  {
    "id": "USR00286-2026-04-20 10:54:05",
    "severity": "High",
    "title": "Cross-domain access pattern",
    "user": "ronald.lee",
    "time": "1m ago",
    "icon": "shuffle"
  },
  {
    "id": "USR00057-2026-04-20 10:54:05",
    "severity": "Medium",
    "title": "Cross-domain access pattern",
    "user": "zainab.jo",
    "time": "1m ago",
    "icon": "shuffle"
  },
  {
    "id": "USR00078-2026-04-20 10:54:05",
    "severity": "Medium",
    "title": "Privileged admin activity burst",
    "user": "christopher.menon",
    "time": "1m ago",
    "icon": "key"
  },
  {
    "id": "USR00107-2026-04-20 10:54:05",
    "severity": "Low",
    "title": "After-hours access spike",
    "user": "daniel.anderson",
    "time": "1m ago",
    "icon": "moon"
  },
  {
    "id": "USR00028-2026-04-19 10:54:05",
    "severity": "High",
    "title": "Cross-domain access pattern",
    "user": "paul.singh",
    "time": "1d ago",
    "icon": "shuffle"
  },
  {
    "id": "USR00220-2026-04-19 10:54:05",
    "severity": "Medium",
    "title": "Cross-domain access pattern",
    "user": "arjun.hwang",
    "time": "1d ago",
    "icon": "shuffle"
  },
  {
    "id": "USR00193-2026-04-19 10:54:05",
    "severity": "Low",
    "title": "After-hours access spike",
    "user": "christopher.kang",
    "time": "1d ago",
    "icon": "moon"
  },
  {
    "id": "USR00094-2026-04-19 10:54:05",
    "severity": "Low",
    "title": "Cross-domain access pattern",
    "user": "donald.schulz",
    "time": "1d ago",
    "icon": "shuffle"
  }
] as const;

export const connectedSystems = [
  {
    "name": "EMAIL",
    "initial": "EM",
    "color": "oklch(0.73 0.16 95)"
  },
  {
    "name": "ADMIN SYS",
    "initial": "AD",
    "color": "oklch(0.69 0.19 345)"
  },
  {
    "name": "SIEM",
    "initial": "SI",
    "color": "oklch(0.71 0.16 195)"
  },
  {
    "name": "Azure AD",
    "initial": "AA",
    "color": "oklch(0.65 0.18 240)"
  },
  {
    "name": "Salesforce",
    "initial": "S",
    "color": "oklch(0.7 0.18 230)"
  },
  {
    "name": "VPN",
    "initial": "VP",
    "color": "oklch(0.69 0.18 300)"
  },
  {
    "name": "ServiceNow",
    "initial": "SN",
    "color": "oklch(0.7 0.18 160)"
  },
  {
    "name": "AD",
    "initial": "AD",
    "color": "oklch(0.64 0.12 255)"
  }
] as const;

export const aiSummary = {
  "confidence": 63,
  "topThreats": 8,
  "criticalUsers": 16,
  "sensitiveAssets": 4,
  "attackPaths": 9,
  "spotlightUser": {
    "id": "USR00036",
    "name": "Nicholas Harris",
    "email": "nicholas.harris@company.com",
    "role": "Analyst - User",
    "dept": "Marketing",
    "score": 100,
    "level": "Critical",
    "lastLogin": "40 days ago",
    "systems": [
      "AD",
      "Azure AD"
    ],
    "anomaly": "repeated after-hours usage + cross-department resource access",
    "status": "Escalated"
  },
  "spotlightAction": "repeated after-hours usage + cross-department resource access"
} as const;

export const headerStats = {
  "dateRange": "Apr 20, 2025 - Apr 20, 2026",
  "filters": 4,
  "alertCount": 8,
  "investigationCount": 12,
  "userCount": 300,
  "eventCount": 900,
  "syncLabel": "Apr 20 model output"
} as const;

export const graphData = {
  "nodes": [
    {
      "id": "u1",
      "label": "Nicholas Harris",
      "sub": "repeated after-hours usage + cross-department resource access",
      "x": 60,
      "y": 70,
      "type": "user",
      "risk": "critical"
    },
    {
      "id": "r1",
      "label": "User",
      "sub": "Marketing",
      "x": 290,
      "y": 70,
      "type": "role",
      "risk": "critical"
    },
    {
      "id": "s1",
      "label": "AD",
      "sub": "Connected system",
      "x": 540,
      "y": 70,
      "type": "system",
      "risk": "high"
    },
    {
      "id": "d1",
      "label": "GL System",
      "sub": "Sensitive path",
      "x": 780,
      "y": 70,
      "type": "resource",
      "risk": "high"
    },
    {
      "id": "u2",
      "label": "Ryan Thomas",
      "sub": "repeated after-hours usage + cross-department resource access",
      "x": 60,
      "y": 200,
      "type": "user",
      "risk": "critical"
    },
    {
      "id": "r2",
      "label": "Service-Account",
      "sub": "Marketing",
      "x": 290,
      "y": 200,
      "type": "role",
      "risk": "critical"
    },
    {
      "id": "s2",
      "label": "VPN",
      "sub": "Connected system",
      "x": 540,
      "y": 200,
      "type": "system",
      "risk": "high"
    },
    {
      "id": "d2",
      "label": "GL System",
      "sub": "Sensitive path",
      "x": 780,
      "y": 200,
      "type": "resource",
      "risk": "high"
    },
    {
      "id": "u3",
      "label": "Mark Patel",
      "sub": "broad multi-system access + cross-department resource access",
      "x": 60,
      "y": 330,
      "type": "user",
      "risk": "critical"
    },
    {
      "id": "r3",
      "label": "Admin",
      "sub": "Operations",
      "x": 290,
      "y": 330,
      "type": "role",
      "risk": "critical"
    },
    {
      "id": "s3",
      "label": "ADMIN SYS",
      "sub": "Connected system",
      "x": 540,
      "y": 330,
      "type": "system",
      "risk": "high"
    },
    {
      "id": "d3",
      "label": "Sensitive Asset",
      "sub": "Sensitive path",
      "x": 780,
      "y": 330,
      "type": "resource",
      "risk": "high"
    }
  ],
  "edges": [
    {
      "from": "u1",
      "to": "r1",
      "risky": true
    },
    {
      "from": "r1",
      "to": "s1",
      "risky": true
    },
    {
      "from": "s1",
      "to": "d1",
      "risky": true
    },
    {
      "from": "u2",
      "to": "r2",
      "risky": true
    },
    {
      "from": "r2",
      "to": "s2",
      "risky": true
    },
    {
      "from": "s2",
      "to": "d2",
      "risky": true
    },
    {
      "from": "u3",
      "to": "r3",
      "risky": true
    },
    {
      "from": "r3",
      "to": "s3",
      "risky": true
    },
    {
      "from": "s3",
      "to": "d3",
      "risky": true
    }
  ]
} as const;
