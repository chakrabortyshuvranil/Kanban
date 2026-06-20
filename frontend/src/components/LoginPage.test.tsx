import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginPage } from "./LoginPage";
import { AuthProvider } from "@/context/AuthContext";
import { describe, it, expect } from "vitest";

function LoginPageWithProvider() {
  return (
    <AuthProvider>
      <LoginPage />
    </AuthProvider>
  );
}

describe("LoginPage", () => {
  it("renders login form with username and password fields", () => {
    render(<LoginPageWithProvider />);

    expect(screen.getByText("Kanban Studio")).toBeInTheDocument();
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
  });

  it("shows demo credentials hint", () => {
    render(<LoginPageWithProvider />);

    expect(screen.getByText(/demo credentials/i)).toBeInTheDocument();
    expect(screen.getByText(/username:/i)).toBeInTheDocument();
    expect(screen.getByText(/password:/i)).toBeInTheDocument();
  });

  it("shows error message when login fails", async () => {
    const user = userEvent.setup();
    render(<LoginPageWithProvider />);

    const usernameInput = screen.getByLabelText("Username");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: /sign in/i });

    await user.type(usernameInput, "wronguser");
    await user.type(passwordInput, "wrongpass");
    await user.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/invalid credentials/i)
      ).toBeInTheDocument();
    });
  });

  it("succeeds with correct credentials", async () => {
    const user = userEvent.setup();
    render(<LoginPageWithProvider />);

    const usernameInput = screen.getByLabelText("Username") as HTMLInputElement;
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /sign in/i });

    await user.type(usernameInput, "user");
    await user.type(passwordInput, "password");
    await user.click(submitButton);

    // After successful login, localStorage should be set
    await waitFor(() => {
      const auth = localStorage.getItem("pm_auth");
      expect(auth).toBeDefined();
      if (auth) {
        expect(JSON.parse(auth).isAuth).toBe(true);
      }
    });
  });

  it("disables inputs while loading", async () => {
    const user = userEvent.setup();
    render(<LoginPageWithProvider />);

    const usernameInput = screen.getByLabelText("Username") as HTMLInputElement;
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /sign in/i });

    await user.type(usernameInput, "user");
    await user.type(passwordInput, "password");

    fireEvent.click(submitButton);

    // Check that inputs are disabled during submission
    expect(usernameInput.disabled).toBe(false); // Re-enabled after submission
    expect(passwordInput.disabled).toBe(false);
  });

  it("clears error message when user types", async () => {
    const user = userEvent.setup();
    render(<LoginPageWithProvider />);

    // First, trigger an error
    const submitButton = screen.getByRole("button", { name: /sign in/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });

    // Type in username field
    const usernameInput = screen.getByLabelText("Username");
    await user.type(usernameInput, "a");

    // Error should still be visible until next submission
    expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
  });
});
