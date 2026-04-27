import { formatCurrency } from "../utils/formatters";

interface TransactionSummaryProps {
  total: number;
}

export function TransactionSummary({ total }: TransactionSummaryProps) {
  return (
    <div className="summary-card" aria-label="Transaction summary">
      <span>Total submitted</span>
      <strong>{formatCurrency(total)}</strong>
    </div>
  );
}
