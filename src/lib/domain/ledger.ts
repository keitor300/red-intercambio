export type LedgerEntryInput = {
  walletId: string;
  amountCi: number;
};

export type WalletBalance = {
  walletId: string;
  balanceCi: number;
};

export function assertPositiveAmount(amountCi: number) {
  if (!Number.isInteger(amountCi) || amountCi <= 0) {
    throw new Error("El importe debe ser un entero positivo.");
  }
}

export function assertBalanced(entries: LedgerEntryInput[], allowSystemOffset = false) {
  const total = entries.reduce((sum, entry) => sum + entry.amountCi, 0);
  if (total !== 0 && !allowSystemOffset) {
    throw new Error("La transaccion contable no balancea en cero.");
  }
}

export function buildPurchaseEntries(buyerWalletId: string, sellerWalletId: string, amountCi: number) {
  assertPositiveAmount(amountCi);
  if (buyerWalletId === sellerWalletId) {
    throw new Error("No se puede comprar una publicacion propia.");
  }
  const entries = [
    { walletId: buyerWalletId, amountCi: -amountCi },
    { walletId: sellerWalletId, amountCi },
  ];
  assertBalanced(entries);
  return entries;
}

export function buildTransferEntries(senderWalletId: string, recipientWalletId: string, amountCi: number) {
  assertPositiveAmount(amountCi);
  if (senderWalletId === recipientWalletId) {
    throw new Error("No se puede transferir creditos a la misma billetera.");
  }
  const entries = [
    { walletId: senderWalletId, amountCi: -amountCi },
    { walletId: recipientWalletId, amountCi },
  ];
  assertBalanced(entries);
  return entries;
}

export function applyEntries(balances: WalletBalance[], entries: LedgerEntryInput[]) {
  const next = new Map(balances.map((balance) => [balance.walletId, balance.balanceCi]));

  for (const entry of entries) {
    next.set(entry.walletId, (next.get(entry.walletId) ?? 0) + entry.amountCi);
  }

  const result = [...next.entries()].map(([walletId, balanceCi]) => ({ walletId, balanceCi }));
  const negative = result.find((balance) => balance.balanceCi < 0);
  if (negative) {
    throw new Error("La operacion dejaria saldo negativo.");
  }

  return result;
}

export function assertUniqueIdempotencyKey(existingKeys: Set<string>, nextKey: string) {
  if (existingKeys.has(nextKey)) {
    throw new Error("La operacion ya fue procesada.");
  }
}
