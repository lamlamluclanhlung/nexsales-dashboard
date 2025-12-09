import React from "react";
import { Provider } from "react-redux";
import { store } from "../store";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("user can login and see dashboard welcome text", async () => {
  const user = userEvent.setup();

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/login"]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByLabelText(/password/i);
  const submitButton = screen.getByRole("button", { name: /login/i });

  await user.clear(emailInput);
  await user.type(emailInput, "admin@nexsales.com");
  await user.clear(passwordInput);
  await user.type(passwordInput, "123456");
  await user.click(submitButton);

  const welcome = await screen.findByText(/NexSales Enterprise Dashboard/i);
  expect(welcome).toBeInTheDocument();
});
