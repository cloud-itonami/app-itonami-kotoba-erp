// Domain requests for osdk/domain-bridge.test.mts (AWAI-4489 W1). Keys are the keyword keys the
// kotoba-erp use cases read. The repositories' default stores reproduce the upstream `_KqeMock`
// (PO-1000: MAT-01 x 100 @ 10.50, SO-1000: MAT-01 x 10 @ 100, opportunity Big Deal 2026 @ 50000).
import type { ActionApiName } from "./constants.mts";

const line = (account: string, amount: number, debit: boolean) => ({ "account-id": account, amount, "is-debit": debit, description: "osdk" });
const opportunity = { Id: "006000000000001AAA", AccountId: "001000000000001AAA", StageName: "Closed Won", Amount: 50000, Probability: 100 };
const billing = { vbeln: "INV-1", netwr: 1000, items: [{ posnr: "10", matnr: "MAT-01", fkimg: 10, netwr: 1000 }] };

export const DOMAIN_PERMIT_CASES: Partial<Record<ActionApiName, unknown>> = {
  "post-kotoba-journal": { "entry-id": "JE-1", lines: [line("1000", 100, true), line("2000", 100, false)] },
  "process-kotoba-event": { "event-type": "GoodsReceiptPosted", "receipt-id": "GR-1", "po-number": "PO-1000", "total-value": 525 },
  "close-kotoba-opportunity": { "opportunity-id": opportunity.Id, "stage-name": "Closed Won", opportunity },
  "generate-kotoba-billing": { "billing-id": "INV-1", "order-id": "SO-1000", billing },
  "receive-kotoba-goods": { mblnr: "GR-1", ebeln: "PO-1000", items: [{ matnr: "MAT-01", menge: 50 }] },
};

export const DOMAIN_DENY_CASES: Partial<Record<ActionApiName, ReadonlyArray<{ rule: string; request: unknown }>>> = {
  "post-kotoba-journal": [
    { rule: "accounting-document-bkpf-does-not-balance", request: { "entry-id": "JE-2", lines: [line("1000", 100, true), line("2000", 90, false)] } },
  ],
  "process-kotoba-event": [
    // A non-receipt event is routed as a direct journal and must still balance.
    { rule: "accounting-document-bkpf-does-not-balance", request: { "event-type": "Manual", "entry-id": "JE-3", lines: [line("1000", 5, true)] } },
  ],
  "close-kotoba-opportunity": [
    { rule: "won-opportunity-invalid", request: { "opportunity-id": opportunity.Id, opportunity: { ...opportunity, Amount: 0 } } },
    { rule: "won-opportunity-invalid", request: { "opportunity-id": opportunity.Id, opportunity: { ...opportunity, Probability: 90 } } },
    { rule: "opportunity-document-missing", request: { "opportunity-id": opportunity.Id } },
  ],
  "generate-kotoba-billing": [
    { rule: "billing-totals-mismatch", request: { "billing-id": "INV-1", "order-id": "SO-1000", billing: { ...billing, netwr: 900 } } },
    { rule: "billing-document-missing", request: { "billing-id": "INV-1", "order-id": "SO-1000" } },
  ],
  "receive-kotoba-goods": [
    { rule: "material-document-invalid-against-po-ekko", request: { mblnr: "GR-2", ebeln: "PO-1000", items: [{ matnr: "MAT-01", menge: 500 }] } },
  ],
};

/** No kotoba-erp use case escalates; every route posts or rejects. */
export const DOMAIN_ESCALATE_CASES: Partial<Record<ActionApiName, unknown>> = {};
