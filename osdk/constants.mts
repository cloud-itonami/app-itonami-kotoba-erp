export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotoba-erp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-erp-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobaerpcore" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotobaErp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba ERP Core Ontology" as const;
export const ONTOLOGY_SUMMARY = "Clean-architecture ERP domain ontology covering financial accounting (FI), materials management (MM), sales & distribution (SD), and CRM modules with Kotoba S-form governed invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-erp-core-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KotobaJournalEntry": "entityId",
  "KotobaMaterialItem": "entityId",
  "KotobaSalesOrder": "entityId",
  "KotobaOpportunity": "entityId",
  "KotobaGoodsReceipt": "entityId",
  "KotobaBillingDocument": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "post-kotoba-journal": {
    "objectType": "KotobaJournalEntry",
    "primaryKey": "entityId"
  },
  "receive-kotoba-goods": {
    "objectType": "KotobaGoodsReceipt",
    "primaryKey": "entityId"
  },
  "generate-kotoba-billing": {
    "objectType": "KotobaBillingDocument",
    "primaryKey": "entityId"
  },
  "close-kotoba-opportunity": {
    "objectType": "KotobaOpportunity",
    "primaryKey": "entityId"
  },
  "process-kotoba-event": {
    "objectType": "KotobaJournalEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
