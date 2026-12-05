// Module-private copies of the primitives used by the AI suggestion feature.
// Subset of src/components/TicketPrimitives.tsx so this module has no
// dependency on the rest of the application.
export const card = "min-w-0 rounded-xl border border-[#d4dfeb] bg-white";
export const inset = "px-3 min-[601px]:px-6";
export const muted = "text-[13px] text-[#4b5f76]";
export const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#a8bbd0] bg-white px-3 font-bold enabled:hover:border-[#8baadd] enabled:hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-[#e0e7ef] disabled:bg-[#e8edf4] disabled:text-[#53657a]";
export const field =
  "block w-full rounded-lg border border-[#a8bbd0] bg-white px-3 py-2 text-[#16283d]";
export const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#215ac1] bg-[#215ac1] px-3 font-bold text-white enabled:hover:bg-[#194aa5] disabled:cursor-not-allowed disabled:border-[#e0e7ef] disabled:bg-[#e8edf4] disabled:text-[#53657a]";

const paths = {
  check: "m5 12 4 4L19 6",
  pen: "m14 6 4 4M4 20l1-5L16 4a2.8 2.8 0 0 1 4 4L9 19z",
  star: "m12 2 3 6.1 6.7 1-4.8 4.7 1.1 6.7-6-3.2-6 3.2 1.1-6.7L2.3 9.1l6.7-1z",
  reply: "m8 5-5 5 5 5M3 10h10a7 7 0 0 1 7 7v2",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
  send: "m21 4-18 8 7 3 3 6 8-17Zm0 0L10 15",
};

export function Icon({
  name,
  className = "size-[18px]",
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill={name === "star" ? "currentColor" : "none"}
      stroke={name === "star" ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
