import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        className="shell flex min-h-[72vh] flex-col justify-center py-32"
      >
        <p className="t-label text-accent">Error 404</p>
        <h1 className="t-h1 mt-6 max-w-[14ch]">
          This path
          <br />
          <span className="text-dim">isn&rsquo;t routed.</span>
        </h1>
        <p className="t-lead mt-6 max-w-[42ch]">
          The page you were looking for doesn&rsquo;t exist — or has moved
          somewhere else in the system.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/#work" size="lg" variant="secondary" arrow>
            Selected work
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
