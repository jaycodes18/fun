import { useState } from "react";
import Seo from "./components/Seo";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatWeDo from "./components/WhatWeDo";
import TexasNetwork from "./components/TexasNetwork";
import Join from "./components/Join";
import Partner from "./components/Partner";
import Footer from "./components/Footer";
import SectionDivider from "./components/ui/SectionDivider";
import CustomCursor from "./components/ui/CustomCursor";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { isWebGLAvailable } from "./lib/webgl";

export default function App() {
  useSmoothScroll();
  const [webgl] = useState(() => isWebGLAvailable());

  return (
    <div className="grain relative min-h-screen">
      <Seo />
      <CustomCursor />
      <Nav />

      <main>
        <Hero webgl={webgl} />
        <SectionDivider />
        <About />
        <SectionDivider />
        <WhatWeDo />
        <SectionDivider />
        <TexasNetwork />
        <SectionDivider />
        <Join />
        <SectionDivider />
        <Partner />
      </main>

      <Footer />
    </div>
  );
}
