import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ChromaticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "solid" | "outline";
}

export function ChromaticButton({
  children,
  variant = "solid",
  className = "",
  type = "button",
  ...props
}: ChromaticButtonProps) {
  const baseStyles =
    "chromatic-cta inline-flex min-h-[42px] items-center justify-center border px-6 py-2.5 micro-label cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  const variantStyles =
    variant === "solid"
      ? "border-pure-black bg-pure-black text-pure-white hover:bg-pure-white hover:text-pure-black"
      : "border-pure-black bg-pure-white text-pure-black hover:bg-pure-black hover:text-pure-white";

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
