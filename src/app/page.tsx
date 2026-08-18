import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { IdentityStrip } from "@/components/sections/IdentityStrip";
import { Layers } from "@/components/sections/Layers";
import { About } from "@/components/sections/About";
import { Perspective } from "@/components/sections/Perspective";
import { Experience } from "@/components/sections/Experience";
import { BeyondResume } from "@/components/sections/BeyondResume";
import { Work } from "@/components/sections/Work";
import { Skills } from "@/components/sections/Skills";
import { Practice } from "@/components/sections/Practice";
import { Credentials } from "@/components/sections/Credentials";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { links, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phoneTel,
  jobTitle: "Electronics & Communication Engineering Student",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Birla Institute of Technology Mesra",
  },
  knowsAbout: [
    "RTL Design",
    "VLSI",
    "RISC-V",
    "Verilog",
    "FPGA",
    "Computer Architecture",
    "Machine Learning",
    "Computer Vision",
    "PyTorch",
    "Full Stack Development",
  ],
  sameAs: [links.github, links.linkedin, links.codolio, links.leetcode],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <IdentityStrip />
        <Layers />
        <About />
        <Perspective />
        <Experience />
        <BeyondResume />
        <Work />
        <Skills />
        <Practice />
        <Credentials />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
