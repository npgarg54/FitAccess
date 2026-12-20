import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../store/store";
import { AppProvider } from "../context/AppContext";
import Navbar from "../components/Navbar/Navbar";

describe("Navbar", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("Offline"));
  });

  it("renders primary navigation links and sign in button", () => {
    render(
      <Provider store={store}>
        <AppProvider>
          <MemoryRouter>
            <Navbar />
          </MemoryRouter>
        </AppProvider>
      </Provider>
    );

    expect(screen.getByText(/Gym Locator/i)).toBeInTheDocument();
    expect(screen.getByText(/Memberships/i)).toBeInTheDocument();
    expect(screen.getByText(/Store/i)).toBeInTheDocument();
    expect(screen.getByText(/Scan Pass/i)).toBeInTheDocument();
    expect(screen.getByText(/Reviews/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign in/i)).toBeInTheDocument();
  });
});
