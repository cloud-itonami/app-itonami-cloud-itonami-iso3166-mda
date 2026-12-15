export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mda" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mdamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mda" as const;
export const ONTOLOGY_DISPLAY_NAME = "Moldova Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Moldova's ISO 3166 territory, procurement registration, tax/business incorporation, and interdiction-list governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mda-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementTender": "tenderId",
  "OperatorEntity": "operatorId",
  "ComplianceGovernor": "governorId",
  "StatuteProvision": "provisionId",
  "MarketEntryPhase": "phaseId",
  "CultureFact": "factId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "operatorId"
  },
  "run-interdiction-check": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "submit-tender-bid": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "factId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
