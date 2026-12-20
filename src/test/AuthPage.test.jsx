import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../store/store";
import { AppProvider } from "../context/AppContext";
import AuthPage from "../pages/AuthPage/AuthPage";

function renderAuth() {
  return render(
    <Provider store={store}>
      <AppProvider>
        <MemoryRouter>
          <AuthPage />
        </MemoryRouter>
      </AppProvider>
    </Provider>
  );
}

describe("AuthPage", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("Offline"));
  });

  it("fills demo credentials when 'Use demo credentials' is clicked", async () => {
    const user = userEvent.setup();
    renderAuth();

    await user.click(screen.getByRole("button", { name: /use demo credentials/i }));
    const passwordInput = screen.getByLabelText(/password/i);
    expect(passwordInput).toHaveValue("password");
  });

  it("validates international phone number on signup", async () => {
    const user = userEvent.setup();
    renderAuth();

    await user.click(screen.getByRole("button", { name: /sign up/i }));
    await user.type(screen.getByPlaceholderText(/your full name/i), "Test User");
    await user.type(screen.getByPlaceholderText(/age/i), "22");
    await user.type(screen.getByPlaceholderText(/\+91/i), "9876543210");
    await user.type(screen.getByPlaceholderText(/you@example\.com/i), "new@test.com");
    await user.type(screen.getByPlaceholderText(/at least 6 characters/i), "secret123");

    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid phone number/i);
  });
});
