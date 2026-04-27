import type { CreateTransactionRequest, Transaction } from "@transaction-app/shared";
import { requestJson } from "./http";

export async function fetchTransactions(): Promise<Transaction[]> {
  return requestJson<Transaction[]>("/transactions");
}

export async function submitTransaction(input: CreateTransactionRequest): Promise<Transaction> {
  return requestJson<Transaction>("/transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });
}
