import type { CreateTransactionRequest, Transaction } from "@transaction-app/shared";

let transactions: Transaction[] = [];

export function listTransactions(): Transaction[] {
  return [...transactions];
}

export function createTransaction(input: CreateTransactionRequest): Transaction {
  const transaction: Transaction = {
    id: crypto.randomUUID(),
    amount: input.amount,
    description: input.description.trim(),
    createdAt: new Date().toISOString()
  };

  transactions = [transaction, ...transactions];

  return transaction;
}

export function resetTransactionsForTest(): void {
  transactions = [];
}
