import { Router } from "express";
import type { CreateTransactionRequest, ValidationErrorResponse } from "@transaction-app/shared";
import { validateTransactionInput } from "@transaction-app/shared";
import { createTransaction, listTransactions } from "./store.js";

export const transactionsRouter = Router();

transactionsRouter.get("/", (_request, response) => {
  response.json(listTransactions());
});

transactionsRouter.post("/", (request, response) => {
  const input = request.body as Partial<CreateTransactionRequest>;
  const errors = validateTransactionInput(input);

  if (Object.keys(errors).length > 0) {
    const payload: ValidationErrorResponse = {
      message: "Transaction payload is invalid.",
      errors
    };

    response.status(400).json(payload);
    return;
  }

  const transaction = createTransaction({
    amount: input.amount,
    description: input.description
  } as CreateTransactionRequest);

  response.status(201).json(transaction);
});
