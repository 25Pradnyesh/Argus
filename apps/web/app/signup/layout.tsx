import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create an Argus account to analyze crypto assets with five AI analysts. Starter credits are included.",
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
