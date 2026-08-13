import { ReactNode } from "react";

export default function PropsChildren({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#2b2b2b] p-4">
      <h3 className="text-xl font-bold text-[#c9a84c]">Props Children</h3>
      {children}
    </div>
  );
}