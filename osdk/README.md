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

## Domain-direct runtime (AWAI-4489)

`runtime.mts` no longer admits governed actions on its own. Every action listed in
`domain-bridge.mts` (`DOMAIN_ACTION_ROUTES`) carries a `domainRequest` and is decided, in both
`VALIDATE_ONLY` and `VALIDATE_AND_EXECUTE`, by this repo's real `.cljk` domain code and governor:
`domain-bridge.mts` runs `domain_bridge.cljk` on the kbb SCI engine (`KBB_HOME`, set by the
`awai-ci-clj24` image) with `domain-bridge.nbb.edn` (no `:deps`, so nothing is downloaded) and a
minimal child environment. A `deny` verdict, a missing `domainRequest`, or an unavailable engine
refuses fail-closed; an `escalate` verdict is recorded as `escalated-human-review`. Receipts carry
the verdict's domain, decision and sha256 digest. `domain-bridge.test.mts` asserts a permit case and
governor refusals for every routed action (`domain-fixtures.mts`).

Local run: `KBB_HOME=<kotoba-lang/kotoba checkout> pnpm run check` (the engine is resolved at
`$KBB_HOME/../org-babashka-nbb/cli.js`, or set `KBB_ENGINE`).
