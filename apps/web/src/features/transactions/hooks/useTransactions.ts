import { useEffect, useMemo, useState } from "react";
import type { CreateTransactionRequest, Transaction } from "@transaction-app/shared";
import { fetchTransactions, submitTransaction } from "../../../lib/api/transactions";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetchTransactions()
      .then((items) => {
        if (isMounted) {
          setTransactions(items);
        }
      })
      .catch(() => {
        if (isMounted) {
          setStatusMessage("Transactions could not be loaded. Check that the API is running.");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const total = useMemo(
    () => transactions.reduce((sum, transaction) => sum + transaction.amount, 0),
    [transactions]
  );

  async function createTransaction(input: CreateTransactionRequest): Promise<boolean> {
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const transaction = await submitTransaction(input);

      setTransactions((current) => [transaction, ...current]);
      setStatusMessage("Transaction submitted successfully.");

      return true;
    } catch {
      setStatusMessage("Transaction could not be submitted. Please try again.");

      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    createTransaction,
    isSubmitting,
    statusMessage,
    total,
    transactions
  };
}
