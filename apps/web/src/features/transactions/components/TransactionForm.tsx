import { type FormEvent, useState } from "react";
import type { CreateTransactionRequest } from "@transaction-app/shared";
import { validateTransactionInput } from "@transaction-app/shared";
import { Button } from "../../../components/ui/Button";
import { Field } from "../../../components/ui/Field";

type FormErrors = Record<string, string>;

interface TransactionFormProps {
  isSubmitting: boolean;
  onSubmit: (input: CreateTransactionRequest) => Promise<boolean>;
  statusMessage: string;
}

export function TransactionForm({ isSubmitting, onSubmit, statusMessage }: TransactionFormProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);
    const nextErrors = validateTransactionInput({
      amount: parsedAmount,
      description
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const wasSubmitted = await onSubmit({
      amount: parsedAmount,
      description
    });

    if (wasSubmitted) {
      setAmount("");
      setDescription("");
    }
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <Field error={errors.amount} errorId="amount-error" htmlFor="amount" label="Transaction Amount">
        <input
          id="amount"
          name="amount"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={Boolean(errors.amount)}
          aria-describedby={errors.amount ? "amount-error" : undefined}
          placeholder="125.50"
        />
      </Field>

      <Field
        error={errors.description}
        errorId="description-error"
        htmlFor="description"
        label="Transaction Description"
      >
        <textarea
          id="description"
          name="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          placeholder="What is this transaction for?"
        />
      </Field>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Transaction"}
      </Button>

      {statusMessage ? (
        <p className="status-message" role="status">
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
