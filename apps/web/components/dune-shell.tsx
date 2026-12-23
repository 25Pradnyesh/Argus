import { DuneBackdrop } from "./dune-backdrop";

/** Full-height page on the desert horizon (sign-in and sign-up). */
export function DuneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <DuneBackdrop />
      <div className="relative flex flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}
