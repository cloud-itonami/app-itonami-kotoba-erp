import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKotobaOpportunity = defineObject({
  apiName: "KotobaOpportunity",
  displayName: "Opportunity",
  pluralDisplayName: "Opportunitys",
  description: "A sales opportunity tracked in the CRM module, representing a potential deal that can be closed through the close_opportunity use case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opportunityName: str(),
    estimatedValue: dbl(),
    probabilityPercent: dbl(),
    isClosed: bool(),
    closedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSalesOrder = defineObject({
  apiName: "KotobaSalesOrder",
  displayName: "Sales Order",
  pluralDisplayName: "Sales Orders",
  description: "A sales order in the SD module that drives billing through the billing use case and links to material items for fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    isBilled: bool(),
    billedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaMaterialItem = defineObject({
  apiName: "KotobaMaterialItem",
  displayName: "Material Item",
  pluralDisplayName: "Material Items",
  description: "A material item in the MM module that is received through the receive_goods use case and tracked through inventory lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemNumber: str(),
    description: str(),
    unitPrice: dbl(),
    quantityOnHand: int(),
    isReceived: bool(),
    receivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaJournalEntry = defineObject({
  apiName: "KotobaJournalEntry",
  displayName: "Journal Entry",
  pluralDisplayName: "Journal Entrys",
  description: "A financial journal entry in the FI module posted through the post_journal use case with Kotoba S-form invariant validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    journalNumber: str(),
    postingDate: ts(),
    debitAmount: dbl(),
    creditAmount: dbl(),
    isBalanced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaBillingDocument = defineObject({
  apiName: "KotobaBillingDocument",
  displayName: "Billing Document",
  pluralDisplayName: "Billing Documents",
  description: "A billing document generated in the SD module from a sales order, representing the financial invoice issued to the buyer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    billingNumber: str(),
    billingDate: ts(),
    netAmount: dbl(),
    taxAmount: dbl(),
    isPostedToFi: bool(),
    postedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaGoodsReceipt = defineObject({
  apiName: "KotobaGoodsReceipt",
  displayName: "Goods Receipt",
  pluralDisplayName: "Goods Receipts",
  description: "A goods receipt document in the MM module recording the physical receipt of materials against a purchase or production order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    receiptDate: ts(),
    quantityReceived: int(),
    movementType: str(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOpportunityToSalesOrder = defineLink({
  apiName: "opportunityToSalesOrder",
  one: {
    object: objKotobaOpportunity,
    metadata: {
      apiName: "salesOrders",
      displayName: "salesOrders",
      pluralDisplayName: "salesOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSalesOrder,
    metadata: {
      apiName: "sourceOpportunity",
      displayName: "sourceOpportunity",
      pluralDisplayName: "sourceOpportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSalesOrderToBillingDocument = defineLink({
  apiName: "salesOrderToBillingDocument",
  one: {
    object: objKotobaSalesOrder,
    metadata: {
      apiName: "billingDocuments",
      displayName: "billingDocuments",
      pluralDisplayName: "billingDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaBillingDocument,
    metadata: {
      apiName: "sourceSalesOrder",
      displayName: "sourceSalesOrder",
      pluralDisplayName: "sourceSalesOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSalesOrderToMaterialItem = defineLink({
  apiName: "salesOrderToMaterialItem",
  one: {
    object: objKotobaSalesOrder,
    metadata: {
      apiName: "materialItems",
      displayName: "materialItems",
      pluralDisplayName: "materialItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaMaterialItem,
    metadata: {
      apiName: "fulfilledByOrder",
      displayName: "fulfilledByOrder",
      pluralDisplayName: "fulfilledByOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialItemToGoodsReceipt = defineLink({
  apiName: "materialItemToGoodsReceipt",
  one: {
    object: objKotobaMaterialItem,
    metadata: {
      apiName: "goodsReceipts",
      displayName: "goodsReceipts",
      pluralDisplayName: "goodsReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaGoodsReceipt,
    metadata: {
      apiName: "receivedItem",
      displayName: "receivedItem",
      pluralDisplayName: "receivedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBillingDocumentToJournalEntry = defineLink({
  apiName: "billingDocumentToJournalEntry",
  one: {
    object: objKotobaBillingDocument,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaJournalEntry,
    metadata: {
      apiName: "sourceBillingDocument",
      displayName: "sourceBillingDocument",
      pluralDisplayName: "sourceBillingDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaErpToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaErpGovernedRecords",
      displayName: "kotobaErpGovernedRecords",
      pluralDisplayName: "kotobaErpGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaOpportunity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobaErpToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaErpDomainItems",
      displayName: "kotobaErpDomainItems",
      pluralDisplayName: "kotobaErpDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaOpportunity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCloseKotobaOpportunity = defineCreateObjectAction({
  objectType: objKotobaOpportunity,
  apiName: "close-kotoba-opportunity",
  displayName: "Close Opportunity",
  description: "Closes a sales opportunity by setting isClosed to true and recording the closedAt timestamp, mirroring the CRM close_opportunity use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opportunityName: reqStr(),
    estimatedValue: reqDbl(),
    probabilityPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateKotobaBilling = defineCreateObjectAction({
  objectType: objKotobaBillingDocument,
  apiName: "generate-kotoba-billing",
  displayName: "Generate Billing",
  description: "Generates a billing document from a sales order, computing net and tax amounts, mirroring the SD billing use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    billingNumber: reqStr(),
    billingDate: reqTs(),
    netAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostKotobaJournal = defineCreateObjectAction({
  objectType: objKotobaJournalEntry,
  apiName: "post-kotoba-journal",
  displayName: "Post Journal Entry",
  description: "Posts a balanced journal entry to the FI ledger, enforcing the Kotoba S-form debit-equals-credit invariant, mirroring the FI post_journal use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalNumber: reqStr(),
    postingDate: reqTs(),
    debitAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessKotobaEvent = defineCreateObjectAction({
  objectType: objKotobaJournalEntry,
  apiName: "process-kotoba-event",
  displayName: "Process Event",
  description: "Processes a domain event through the FI StateGraph to trigger downstream effects, mirroring the FI process_event use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalNumber: reqStr(),
    postingDate: reqTs(),
    debitAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReceiveKotobaGoods = defineCreateObjectAction({
  objectType: objKotobaGoodsReceipt,
  apiName: "receive-kotoba-goods",
  displayName: "Receive Goods",
  description: "Records a goods receipt in the MM module, updating material item quantities and confirming inventory movement, mirroring the MM receive_goods use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    receiptDate: reqTs(),
    quantityReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
