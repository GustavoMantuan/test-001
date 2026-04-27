export interface Transaction {
  id: string;
  amount: number;
  description: string;
  createdAt: string;
}

export interface CreateTransactionRequest {
  amount: number;
  description: string;
}

export interface ValidationErrorResponse {
  message: string;
  errors: Record<string, string>;
}

export const TRANSACTION_DESCRIPTION_MAX_LENGTH = 140;

export function validateTransactionInput(input: Partial<CreateTransactionRequest>): Record<string, string> {
  const errors: Record<string, string> = {};

  if (typeof input.amount !== "number" || Number.isNaN(input.amount)) {
    errors.amount = "Amount must be a number.";
  } else if (!Number.isFinite(input.amount)) {
    errors.amount = "Amount must be finite.";
  } else if (input.amount <= 0) {
    errors.amount = "Amount must be greater than zero.";
  }

  const description = typeof input.description === "string" ? input.description.trim() : "";

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length > TRANSACTION_DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${TRANSACTION_DESCRIPTION_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
}
