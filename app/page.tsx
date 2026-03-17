import AboutUsSection from "@/components/mvpblocks/about-us-1";
import Features from "@/components/mvpblocks/feature-3";
import FooterSection from "@/components/mvpblocks/footer-4col";
import Header from "@/components/mvpblocks/header-1";
import HeroSection from "@/components/mvpblocks/mockup-hero";
import PartnersSection from "@/components/mvpblocks/partners";
import ScreenshotsGridSection from "@/components/mvpblocks/screenshots-grid";
import UniqueSellingFeatures from "@/components/mvpblocks/UniqueSellingFeatures";
import WaitlistSection from "@/components/mvpblocks/waitlist";

import React from "react";

export default function HomePage() {
  return (
    <>
      <Header />

      <HeroSection />

      <AboutUsSection />

      <Features />

      <UniqueSellingFeatures />

      <PartnersSection />

      <ScreenshotsGridSection />

      <WaitlistSection />

      <FooterSection />
    </>
  );
}
