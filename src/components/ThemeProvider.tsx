"use client";

// Client Component: next-themes reads localStorage and touches the DOM,
// so it can only run in the browser. Wraps the whole app in layout.tsx.
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export default function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
