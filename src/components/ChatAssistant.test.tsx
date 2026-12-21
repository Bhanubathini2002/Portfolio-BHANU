import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ChatAssistant from "./ChatAssistant";

test("launcher opens the panel and a suggestion gets a grounded answer", async () => {
  render(<ChatAssistant />);
  fireEvent.click(screen.getByRole("button", { name: /ask about bhanu/i }));
  expect(screen.getByLabelText(/ask about bhanu, or paste a job description/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Show live projects" }));
  expect(await screen.findByText(/Live products:/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Explorejobs" })).toHaveAttribute(
    "href",
    "https://explorejobs.tech"
  );
});

test("close button returns to the launcher", () => {
  render(<ChatAssistant />);
  fireEvent.click(screen.getByRole("button", { name: /ask about bhanu/i }));
  fireEvent.click(screen.getByRole("button", { name: /close chat assistant/i }));
  expect(screen.getByRole("button", { name: /ask about bhanu/i })).toBeInTheDocument();
});
