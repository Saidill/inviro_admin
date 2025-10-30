import * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.ComponentProps<"div">;
type PProps = React.ComponentProps<"p">;
type SpanProps = React.ComponentProps<"span">;

function Card({ children, className, ...props }: DivProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-xl border border-blue-300 bg-white shadow-sm",
        "w-[209px] h-[103px] sm:w-[260px] sm:h-[120px] md:w-[300px] md:h-[103px]",
        "px-4 py-3",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function CardTitle({ children, className, ...props }: PProps) {
  return (
    <p
      className={cn(
        "text-sm font-semibold text-black m-0",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

function CardBadge({ children, className, ...props }: SpanProps) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-xl bg-gray-300 text-black font-bold",
        "w-16 h-8 text-sm self-end",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Card, CardTitle, CardBadge };
