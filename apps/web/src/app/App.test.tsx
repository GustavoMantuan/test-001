import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

const fetchMock = vi.fn<typeof fetch>();

describe("App", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("submits and displays transaction details", async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        })
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "transaction-1",
            amount: 250,
            description: "Office supplies",
            createdAt: "2026-04-27T12:00:00.000Z"
          }),
          {
            status: 201,
            headers: { "Content-Type": "application/json" }
          }
        )
      );

    render(<App />);

    await userEvent.type(screen.getByLabelText(/transaction amount/i), "250");
    await userEvent.type(screen.getByLabelText(/transaction description/i), "Office supplies");
    await userEvent.click(screen.getByRole("button", { name: /submit transaction/i }));

    await waitFor(() => {
      expect(screen.getByText("Office supplies")).toBeInTheDocument();
    });

    expect(screen.getAllByText("$250.00")).toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3000/transactions",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ amount: 250, description: "Office supplies" })
      })
    );
  });
});
