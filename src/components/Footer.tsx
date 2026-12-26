import Link from "next/link";
import MaterialIcon from "@/components/MaterialIcon";

const linkClass = "py-2 transition-colors hover:text-primary";

export default function Footer() {
  return (
    <footer className="mx-auto mt-12 flex w-full max-w-6xl flex-col items-center gap-6 border-t border-grid-line px-6 py-10 text-center text-base text-slate-300">
      <a
        href="tel:+15703608689"
        className="flex w-full items-center justify-center gap-3 border border-primary px-8 py-4 text-xl font-bold text-primary transition-colors hover:bg-primary hover:text-background sm:w-auto"
      >
        <MaterialIcon icon="call" className="text-[24px]" />
        Call 570-360-8689
      </a>
      <p className="max-w-2xl leading-relaxed">
        JShaner Ventures · Muncy, PA 17756
        <br />
        Serving Muncy, Montoursville, Williamsport &amp;{" "}
        <Link href="/service-area" className="underline underline-offset-4 transition-colors hover:text-primary">nearby counties</Link>
      </p>
      <nav aria-label="Footer navigation" className="flex gap-8">
        <Link href="/legal#privacy" className={linkClass}>Privacy</Link>
        <Link href="/legal#terms" className={linkClass}>Terms</Link>
        <Link href="/contact" className={linkClass}>Contact</Link>
      </nav>
      <div className="flex flex-col items-center gap-2 font-mono text-sm text-text-muted sm:flex-row sm:gap-6">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          SYSTEM: ONLINE
        </span>
        <span>&copy; 2026 JShaner Ventures. All rights reserved.</span>
      </div>
    </footer>
  );
}
