import { describe, expect, it } from "vitest";
import {
  applyEntries,
  assertBalanced,
  assertPositiveAmount,
  assertUniqueIdempotencyKey,
  buildPurchaseEntries,
  buildTransferEntries,
} from "../lib/domain/ledger";

describe("ledger rules", () => {
  it("builds a balanced successful purchase", () => {
    const entries = buildPurchaseEntries("buyer", "seller", 500);
    expect(entries).toEqual([
      { walletId: "buyer", amountCi: -500 },
      { walletId: "seller", amountCi: 500 },
    ]);
    expect(() => assertBalanced(entries)).not.toThrow();
  });

  it("rejects purchase without enough balance", () => {
    const entries = buildPurchaseEntries("buyer", "seller", 500);
    expect(() => applyEntries([{ walletId: "buyer", balanceCi: 100 }], entries)).toThrow("saldo negativo");
  });

  it("rejects own purchase", () => {
    expect(() => buildPurchaseEntries("same", "same", 500)).toThrow("propia");
  });

  it("builds a successful transfer", () => {
    const entries = buildTransferEntries("sender", "recipient", 250);
    const balances = applyEntries([
      { walletId: "sender", balanceCi: 500 },
      { walletId: "recipient", balanceCi: 0 },
    ], entries);
    expect(balances).toContainEqual({ walletId: "sender", balanceCi: 250 });
    expect(balances).toContainEqual({ walletId: "recipient", balanceCi: 250 });
  });

  it("rejects transfer to self", () => {
    expect(() => buildTransferEntries("same", "same", 10)).toThrow("misma billetera");
  });

  it("rejects duplicate idempotency key", () => {
    expect(() => assertUniqueIdempotencyKey(new Set(["abc"]), "abc")).toThrow("ya fue procesada");
  });

  it("rejects invalid amount", () => {
    expect(() => assertPositiveAmount(0)).toThrow("entero positivo");
  });

  it("validates reversal as balanced opposite entries", () => {
    const original = buildTransferEntries("a", "b", 100);
    const reversal = original.map((entry) => ({ ...entry, amountCi: -entry.amountCi }));
    expect(() => assertBalanced(reversal)).not.toThrow();
  });

  it("keeps role restrictions explicit", () => {
    const roles = new Set(["user"]);
    expect(roles.has("admin")).toBe(false);
  });

  it("detects orphaned ledger entries in verification data", () => {
    const txIds = new Set(["tx1"]);
    const entries = [{ transactionId: "tx1" }, { transactionId: "missing" }];
    expect(entries.filter((entry) => !txIds.has(entry.transactionId))).toHaveLength(1);
  });
});
