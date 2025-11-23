import { ComponentPropsWithoutRef } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils/cn";

interface Props extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  leadingIcon?: string;
  trailingIcon?: string;
  variant?: string;
  mode?: string;
  outline?: boolean;
  flat?: boolean;
  className?: string;
}

export function Button({
  label,
  leadingIcon,
  trailingIcon,
  className,
  variant,
  mode,
  outline = false,
  ...props
}: Props) {
  return (
    <button
      className={cn(
        `flex items-center gap-1 transition-all duration-200 bg-neutral-50 px-3 py-1.5 rounded-sm border border-neutral-300 hover:bg-neutral-100 hover:cursor-pointer *:transition-all *:duration-200 active:bg-linear-to-b active:from-neutral-100 active:to-neutral-50 ${className}`,
        {
          "inset-shadow-sm inset-shadow-transparent active:inset-shadow-neutral-600 active:*:translate-y-0.5":
            mode === "neumorphic",
        },
        outline
          ? {
              "border-indigo-600 text-indigo-600 hover:text-white hover:bg-indigo-600 active:from-indigo-700 active:bg-linear-to-b active:to-indigo-600 hover:border-transparent":
                variant === "primary",
              "bg-pink-600 text-white hover:bg-pink-700 active:bg-linear-to-b active:from-pink-700 active:to-pink-600 border-transparent":
                variant === "secondary",
            }
          : {
              "bg-indigo-600 text-white hover:bg-indigo-700 active:from-indigo-700 active:bg-linear-to-b active:to-indigo-600 border-transparent":
                variant === "primary",
              "bg-pink-600 text-white hover:bg-pink-700 active:bg-linear-to-b active:from-pink-700 active:to-pink-600 border-transparent":
                variant === "secondary",
            }
      )}
      {...props}
    >
      {leadingIcon && <Icon icon={leadingIcon} width={21} height={21} />}
      <span>{label}</span>
      {trailingIcon && <Icon icon={trailingIcon} width={21} height={21} />}
    </button>
  );
}
