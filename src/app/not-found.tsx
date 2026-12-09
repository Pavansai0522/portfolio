import Link from "@/components/AppLink";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col justify-center px-[var(--gutter)]">
      <p className="display figures text-ink-2">404</p>
      <h1 className="mt-3 max-w-[14ch] text-[clamp(2.6rem,8vw,5.5rem)] font-bold leading-[0.95] [font-stretch:85%]">This trail isn&rsquo;t on the map.</h1>
      <p className="mt-6 max-w-[40ch] text-lg">The page may have moved. Start again from the homepage and use the legend to find your way.</p>
      <Link href="/" className="display mt-8 w-fit rounded-sm bg-ink px-5 py-3 font-semibold text-mylar no-underline">Go to the homepage</Link>
    </main>
  );
}
