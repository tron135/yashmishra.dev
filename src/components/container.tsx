import type { PropsWithChildren } from "react";

type ContainerProps = PropsWithChildren<{
  className?: string;
}>;

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-content px-gutter sm:px-gutter-sm lg:px-gutter-lg ${className}`}
    >
      {children}
    </div>
  );
}