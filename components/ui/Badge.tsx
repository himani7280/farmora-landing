import { ReactNode } from "react";
import { FaLeaf } from "react-icons/fa6";

export interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode | boolean;
  variant?: "outline" | "gold" | "mint" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses = {
  outline: "border border-[#0b3b1f]/20 text-[#0b3b1f] bg-transparent",
  gold: "border border-[#c08a2e]/40 bg-[#c08a2e]/15 text-[#0b3b1f] font-semibold",
  mint: "border border-[#e6efd5] bg-[#e6efd5]/70 text-[#0b3b1f]",
  subtle: "border border-[#0b3b1f]/10 bg-[#0b3b1f]/5 text-[#0b3b1f]",
};

const sizeClasses = {
  sm: "px-3.5 py-1 text-xs",
  md: "px-4 py-1.5 sm:px-5 sm:py-2 text-sm sm:text-[15px]",
};

export default function Badge({
  children,
  icon = false,
  variant = "outline",
  size = "md",
  className = "",
}: BadgeProps) {
  const iconNode =
    icon === true ? (
      <FaLeaf className="shrink-0 text-[#0b3b1f] text-xs sm:text-sm" />
    ) : (
      icon || null
    );

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full font-(family-name:--font-body) font-medium ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {iconNode}
      <span>{children}</span>
    </span>
  );
}
