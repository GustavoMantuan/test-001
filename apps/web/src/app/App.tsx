import { TransactionForm } from "../features/transactions/components/TransactionForm";
import { TransactionList } from "../features/transactions/components/TransactionList";
import { TransactionSummary } from "../features/transactions/components/TransactionSummary";
import { useTransactions } from "../features/transactions/hooks/useTransactions";
import "./styles.css";

export function App() {
  const { createTransaction, isSubmitting, statusMessage, total, transactions } = useTransactions();

  return (
    <main className="app-shell">
      <section className="hero-card" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Transaction Portal</p>
          <h1 id="page-title">Submit a monetary transaction</h1>
          <p className="hero-copy">
            Capture a transaction amount and description, then review recently submitted items below.
          </p>
        </div>
        <TransactionSummary total={total} />
      </section>

      <section className="content-grid">
        <TransactionForm isSubmitting={isSubmitting} onSubmit={createTransaction} statusMessage={statusMessage} />
        <TransactionList transactions={transactions} />
      </section>
    </main>
  );
}
