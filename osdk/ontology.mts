import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kotoba-erp under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKotobaJournalEntry = defineObject({
  apiName: "KotobaJournalEntry",
  displayName: "Kotoba Journal Entry",
  pluralDisplayName: "Kotoba Journal Entrys",
  description: "A double-entry journal record in the FI module, validated by Kotoba S-form post_journal rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    journalNumber: str(),
    postingDate: ts(),
    totalDebitAmount: dbl(),
    totalCreditAmount: dbl(),
    isBalanced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaMaterialItem = defineObject({
  apiName: "KotobaMaterialItem",
  displayName: "Kotoba Material Item",
  pluralDisplayName: "Kotoba Material Items",
  description: "A material master record in the MM module governing goods receipt and inventory tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialCode: str(),
    description: str(),
    unitOfMeasure: str(),
    currentStockLevel: dbl(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSalesOrder = defineObject({
  apiName: "KotobaSalesOrder",
  displayName: "Kotoba Sales Order",
  pluralDisplayName: "Kotoba Sales Orders",
  description: "A sales order entity in the SD module that drives billing and fulfillment workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    orderDate: ts(),
    netAmount: dbl(),
    currencyCode: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaOpportunity = defineObject({
  apiName: "KotobaOpportunity",
  displayName: "Kotoba Opportunity",
  pluralDisplayName: "Kotoba Opportunitys",
  description: "A CRM opportunity record tracking sales pipeline progression and closure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opportunityName: str(),
    expectedRevenue: dbl(),
    probabilityPercent: dbl(),
    closeDate: ts(),
    isClosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaGoodsReceipt = defineObject({
  apiName: "KotobaGoodsReceipt",
  displayName: "Kotoba Goods Receipt",
  pluralDisplayName: "Kotoba Goods Receipts",
  description: "A goods receipt document in the MM module recording physical material intake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    receiptDate: ts(),
    quantityReceived: dbl(),
    vendorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaBillingDocument = defineObject({
  apiName: "KotobaBillingDocument",
  displayName: "Kotoba Billing Document",
  pluralDisplayName: "Kotoba Billing Documents",
  description: "A billing document in the SD module generated from sales orders via the billing use case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    billingNumber: str(),
    billingDate: ts(),
    grossAmount: dbl(),
    netAmount: dbl(),
    isPosted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJournalEntryToBillingDocument = defineLink({
  apiName: "journalEntryToBillingDocument",
  one: {
    object: objKotobaJournalEntry,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaBillingDocument,
    metadata: {
      apiName: "billingDocument",
      displayName: "billingDocument",
      pluralDisplayName: "billingDocument",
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
      apiName: "salesOrder",
      displayName: "salesOrder",
      pluralDisplayName: "salesOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGoodsReceiptToMaterialItem = defineLink({
  apiName: "goodsReceiptToMaterialItem",
  one: {
    object: objKotobaGoodsReceipt,
    metadata: {
      apiName: "goodsReceipts",
      displayName: "goodsReceipts",
      pluralDisplayName: "goodsReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaMaterialItem,
    metadata: {
      apiName: "materialItem",
      displayName: "materialItem",
      pluralDisplayName: "materialItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpportunityToSalesOrder = defineLink({
  apiName: "opportunityToSalesOrder",
  one: {
    object: objKotobaOpportunity,
    metadata: {
      apiName: "opportunities",
      displayName: "opportunities",
      pluralDisplayName: "opportunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSalesOrder,
    metadata: {
      apiName: "salesOrder",
      displayName: "salesOrder",
      pluralDisplayName: "salesOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialItemToSalesOrder = defineLink({
  apiName: "materialItemToSalesOrder",
  one: {
    object: objKotobaMaterialItem,
    metadata: {
      apiName: "materialItems",
      displayName: "materialItems",
      pluralDisplayName: "materialItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSalesOrder,
    metadata: {
      apiName: "salesOrderRef5",
      displayName: "salesOrderRef5",
      pluralDisplayName: "salesOrderRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPostKotobaJournal = defineCreateObjectAction({
  objectType: objKotobaJournalEntry,
  apiName: "post-kotoba-journal",
  displayName: "Post Kotoba Journal Entry",
  description: "Posts a new journal entry in the FI module, enforcing the Kotoba S-form balance invariant (debit equals credit).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalNumber: reqStr(),
    postingDate: reqTs(),
    totalDebitAmount: reqDbl(),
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
  displayName: "Receive Kotoba Goods",
  description: "Records a goods receipt in the MM module and updates the linked material item stock level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    receiptDate: reqTs(),
    quantityReceived: reqDbl(),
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
  displayName: "Generate Kotoba Billing",
  description: "Creates a billing document from a sales order via the SD billing use case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    billingNumber: reqStr(),
    billingDate: reqTs(),
    grossAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseKotobaOpportunity = defineCreateObjectAction({
  objectType: objKotobaOpportunity,
  apiName: "close-kotoba-opportunity",
  displayName: "Close Kotoba Opportunity",
  description: "Closes an opportunity in the CRM module, setting isClosed to true and recording the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opportunityName: reqStr(),
    expectedRevenue: reqDbl(),
    probabilityPercent: reqDbl(),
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
  displayName: "Process Kotoba Event",
  description: "Routes a domain event through the StateGraph to trigger downstream module processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalNumber: reqStr(),
    postingDate: reqTs(),
    totalDebitAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
