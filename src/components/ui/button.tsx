"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "font-button inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 relative overflow-hidden group",
  {
    variants: {
      variant: {
        default:
          "bg-charcoal text-white hover:bg-gold hover:text-charcoal",
        gold: "bg-gold text-charcoal hover:bg-gold-dark hover:text-white",
        outline:
          "border border-charcoal/20 bg-transparent text-charcoal hover:border-gold hover:text-gold-dark",
        ghost: "bg-transparent text-charcoal hover:text-gold",
        soft: "bg-warm-white text-charcoal hover:bg-light-gray",
      },
      size: {
        default: "h-12 px-8 text-[0.7rem]",
        sm: "h-10 px-6 text-[0.65rem]",
        lg: "h-14 px-10 text-[0.75rem]",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  magnetic?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      magnetic = false,
      children,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const localRef = React.useRef<HTMLButtonElement | null>(null);

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      onMouseMove?.(e);
      if (!magnetic || !localRef.current) return;
      const rect = localRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      localRef.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    };

    const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      onMouseLeave?.(e);
      if (!localRef.current) return;
      localRef.current.style.transform = "translate(0, 0)";
    };

    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild) {
      return (
        <Slot
          className={classes}
          ref={setRefs}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          data-cursor="button"
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={classes}
        ref={setRefs}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="button"
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
