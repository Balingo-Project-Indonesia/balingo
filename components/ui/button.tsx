import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-bold tracking-wide transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-balingo-green focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-11 min-w-11",
  {
    variants: {
      variant: {
        balingo:
          "bg-balingo-sage text-white border-2 border-balingo-sage-border border-b-[5px] hover:bg-[#4E5E54] active:translate-y-[2px] active:border-b-[3px]",
        outline:
          "bg-white text-balingo-ink border-2 border-balingo-divider border-b-[4px] hover:bg-neutral-50 active:translate-y-px active:border-b-[3px]",
      },
      size: {
        default: "rounded-[15px] px-6 py-3 text-base",
        hero: "rounded-[15px] min-h-[54px] px-8 text-[17px] sm:text-[19px] lg:h-[70px] lg:min-w-[253px] lg:text-[23px]",
        ctaLarge:
          "rounded-[18px] w-full max-w-[494px] min-h-[58px] px-8 text-[18px] sm:h-18 sm:text-[22px] lg:h-21 lg:text-[28px]",
      },
    },
    defaultVariants: {
      variant: "balingo",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/**
 * Primary Balingo game-style button with tactile bottom border and 44x44px minimum target.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
