import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to Argus to run committee analyses, review your decisions and check your credits.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
