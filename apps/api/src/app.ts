import cors from "cors";
import express from "express";
import { transactionsRouter } from "./transactions/router.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.use("/transactions", transactionsRouter);

  return app;
}
