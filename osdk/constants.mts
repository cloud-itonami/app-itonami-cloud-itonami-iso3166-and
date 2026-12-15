export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-and" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.andmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166And" as const;
export const ONTOLOGY_DISPLAY_NAME = "Andorra Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Andorra's public-sector market-entry compliance actor, covering procurement thresholds under Llei 14/2022, mercantile registry verification, NRT tax standing, and the seven-check" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/and-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementContract": "entityId",
  "MercantileEntity": "entityId",
  "ComplianceGovernorCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "StatuteProvision": "entityId",
  "CultureFact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-direct-contracting-threshold": {
    "objectType": "ProcurementContract",
    "primaryKey": "entityId"
  },
  "verify-nrt-tax-standing": {
    "objectType": "MercantileEntity",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "run-compliance-governor-pipeline": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "entityId"
  },
  "register-mercantile-entity": {
    "objectType": "MercantileEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
