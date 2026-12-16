export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotoba-erp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-erp-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobaerp" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotobaErp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba ERP Core Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kotoba ERP domain covering financial accounting (FI), materials management (MM), sales & distribution (SD), and CRM modules with Kotoba S-form invariant enforcement." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaErpToRepositoryAnchor",
    "fromObject": "KotobaOpportunity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaErpToCanonicalParent",
    "fromObject": "KotobaOpportunity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-erp-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KotobaOpportunity": "entityId",
  "KotobaSalesOrder": "entityId",
  "KotobaMaterialItem": "entityId",
  "KotobaJournalEntry": "entityId",
  "KotobaBillingDocument": "entityId",
  "KotobaGoodsReceipt": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "close-kotoba-opportunity": {
    "objectType": "KotobaOpportunity",
    "primaryKey": "entityId"
  },
  "generate-kotoba-billing": {
    "objectType": "KotobaBillingDocument",
    "primaryKey": "entityId"
  },
  "post-kotoba-journal": {
    "objectType": "KotobaJournalEntry",
    "primaryKey": "entityId"
  },
  "process-kotoba-event": {
    "objectType": "KotobaJournalEntry",
    "primaryKey": "entityId"
  },
  "receive-kotoba-goods": {
    "objectType": "KotobaGoodsReceipt",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
