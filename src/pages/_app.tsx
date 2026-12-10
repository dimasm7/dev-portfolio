import "@/styles/globals.css";
import { Layout } from "@/components";
import type { AppProps } from "next/app";
import { Inter, Space_Grotesk } from "next/font/google";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${body.variable} ${display.variable}`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  )
}
