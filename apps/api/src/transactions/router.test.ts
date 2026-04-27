import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { resetTransactionsForTest } from "./store.js";

describe("transactions API", () => {
  beforeEach(() => {
    resetTransactionsForTest();
  });

  it("creates and retrieves a transaction", async () => {
    const app = createApp();

    const createResponse = await request(app)
      .post("/transactions")
      .send({ amount: 125.5, description: "Client invoice" })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      amount: 125.5,
      description: "Client invoice"
    });
    expect(createResponse.body.id).toEqual(expect.any(String));
    expect(createResponse.body.createdAt).toEqual(expect.any(String));

    const listResponse = await request(app).get("/transactions").expect(200);

    expect(listResponse.body).toHaveLength(1);
    expect(listResponse.body[0]).toMatchObject(createResponse.body);
  });
});
