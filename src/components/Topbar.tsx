import Link from "next/link";
import type { ReactNode } from "react";

export function Topbar({
  brand,
  href,
  children,
}: {
  brand: string;
  href: string;
  children?: ReactNode;
}) {
  return (
    <div className="topbar">
      <Link className="brand" href={href}>
        {brand}
      </Link>
      {children ? <div className="toplinks">{children}</div> : null}
    </div>
  );
}
