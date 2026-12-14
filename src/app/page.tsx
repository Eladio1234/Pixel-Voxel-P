"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import PopularProducts from "@/components/PopularProducts";
import Process from "@/components/Process";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFD] text-brand-navy">
      <Header />
      <main className="flex-1">
        <Hero onSearch={setSearchQuery} />
        <CategoryGrid filterQuery={searchQuery} />
        <PopularProducts />
        <Process />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
