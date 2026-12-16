<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kotoba-erp — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-erp-v1`
- **Display Name**: Kotoba ERP Core Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaErpToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaErpToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KotobaOpportunity` (PK: `entityId`) — A sales opportunity tracked in the CRM module, representing a potential deal that can be closed through the close_opportunity use case.
- `KotobaSalesOrder` (PK: `entityId`) — A sales order in the SD module that drives billing through the billing use case and links to material items for fulfillment.
- `KotobaMaterialItem` (PK: `entityId`) — A material item in the MM module that is received through the receive_goods use case and tracked through inventory lifecycle.
- `KotobaJournalEntry` (PK: `entityId`) — A financial journal entry in the FI module posted through the post_journal use case with Kotoba S-form invariant validation.
- `KotobaBillingDocument` (PK: `entityId`) — A billing document generated in the SD module from a sales order, representing the financial invoice issued to the buyer.
- `KotobaGoodsReceipt` (PK: `entityId`) — A goods receipt document in the MM module recording the physical receipt of materials against a purchase or production order.
