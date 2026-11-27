import type { ReactNode } from "react";
import { Layout } from "@/features/auth/server/Layout";

export default function AuthenticationLayout({ children }: { children: ReactNode }) {
  return <Layout>{children}</Layout>;
}
