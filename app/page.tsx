import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  alternates: { canonical: "https://loancentral.in/" },
};

export default function Home() {
  return <HomePage />;
}
