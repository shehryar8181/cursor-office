import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "rounded-[8px] bg-white px-5 py-2 text-[14px] font-medium text-[#2B2B2E]",
  secondary:
    "rounded-[8px] bg-[#525866] px-4 py-1.5 text-[14px] text-[#fafafa] font-inter",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: keyof typeof variants;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `${variants[variant]} inline-flex items-center justify-center ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
