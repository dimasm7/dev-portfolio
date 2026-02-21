"use client";

import "@/styles/globals.css";
import { Layout } from "@/components";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";

const ThemeProvider = dynamic(
  async () => {
    const mod = await import("@material-tailwind/react");
    return mod.ThemeProvider;
  },
  { ssr: false }
) as any;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  )
}
