import { LoginForm } from "./client/LoginForm/LoginForm";
import { RegisterForm } from "./client/RegisterForm/RegisterForm";

type AuthMode = "login" | "register";

function Auth({ mode }: { mode: AuthMode }) {
  return mode === "login" ? <LoginForm /> : <RegisterForm />;
}

export { Auth };
