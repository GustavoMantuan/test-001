import type { Transaction } from "@transaction-app/shared";
import { Panel } from "../../../components/ui/Panel";
import { formatCurrency, formatTransactionDate } from "../utils/formatters";

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  return (
    <Panel className="transactions-panel" aria-labelledby="transactions-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Activity</p>
          <h2 id="transactions-title">Submitted transactions</h2>
        </div>
        <span className="count-pill">{transactions.length}</span>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions have been submitted yet.</p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((transaction) => (
            <li className="transaction-item" key={transaction.id}>
              <div>
                <strong>{transaction.description}</strong>
                <span>{formatTransactionDate(transaction.createdAt)}</span>
              </div>
              <span className="transaction-amount">{formatCurrency(transaction.amount)}</span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
