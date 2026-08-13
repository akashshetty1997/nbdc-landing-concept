export function SiteFooter() {
  return (
    <footer className="mt-4 bg-primary px-5 py-12 lg:rounded-t-[2.5rem]">
      <p className="font-[family-name:var(--font-display)] text-[2.5rem] leading-[0.85] font-extrabold tracking-[-0.05em] text-primary-foreground">
        no
        <br />
        bad
        <br />
        days
        <br />
        club
      </p>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-primary-foreground/70">
        <li>How it works</li>
        <li>City</li>
        <li>Team</li>
      </ul>

      <p className="mt-8 max-w-[42ch] text-[12px] leading-relaxed text-primary-foreground/60">
        Unofficial concept page built by Akash Shetty as an interview exercise
        for No Bad Days Club. Not affiliated with the company. Venue names and XP
        values come from the live product.
      </p>
    </footer>
  );
}