import Link from "next/link";
import React from "react";

type LinkWithIconProps = {
  href: string;
  icon?: React.ReactNode;
  position: "left" | "right";
  text?: string;
};

export default function LinkWithIcon({
  href,
  icon,
  position,
  text,
}: LinkWithIconProps) {
  return (
    <Link href={href} className="flex items-center gap-2 whitespace-nowrap font-medium text-muted-foreground transition-colors hover:text-primary">
      {position === "left" && icon}
      <span>{text}</span>
      {position === "right" && icon}
    </Link>
  );
}
