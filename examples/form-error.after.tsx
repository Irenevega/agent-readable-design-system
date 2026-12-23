// The same component, after reading the documents.
import { AlertIcon } from "./icons";

export function FormError({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="mt-[8px] flex gap-[8px] rounded-[12px] bg-[var(--surface-floating)] p-[12px] text-[14px] text-[var(--error)]"
    >
      <AlertIcon aria-hidden="true" />
      {message}
    </p>
  );
}
