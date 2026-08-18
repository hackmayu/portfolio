import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/** A breath between the formal record and the work itself. Not a section. */
export function BeyondResume() {
  return (
    <div className="hairline-t">
      <div className="shell py-20 lg:py-28">
        <Reveal className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <h2 className="t-h2 max-w-[14ch]">
              Beyond the résumé.
            </h2>
            <p className="t-lead mt-5 max-w-[42ch]">
              A résumé shows what I&rsquo;ve done. This is where I show how I
              build.
            </p>
          </div>

          <ButtonLink href="#work" size="lg" variant="secondary" arrow>
            Explore the work
          </ButtonLink>
        </Reveal>
      </div>
    </div>
  );
}
