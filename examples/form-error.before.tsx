// What an agent writes when nobody tells it otherwise. It looks almost right.
export function FormError({ message }: { message: string }) {
  return (
    <p className="mt-[10px] rounded-[6px] bg-gray-800 p-[12px] text-[13.5px]" style={{ color: "#fe4d45" }}>
      {message}
    </p>
  );
}
