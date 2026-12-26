import Link from "next/link";
import MaterialIcon from "@/components/MaterialIcon";
import { areaServed, counties, towns } from "@/lib/service-area";

const url = "https://jshaner.ventures/service-area";

export const metadata = {
  title: "Small Business Help in Muncy & Williamsport, PA",
  description:
    "Local SEO, websites, business data audits, and AI training from Muncy, PA. See where I work, what happens at your place, and what we can do online.",
  alternates: { canonical: url },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Small business SEO, websites, data audits, and AI training",
      url,
      provider: { "@id": "https://jshaner.ventures/#business" },
      areaServed,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://jshaner.ventures/" },
        { "@type": "ListItem", position: 2, name: "Service area", item: url },
      ],
    },
  ],
};

const work = [
  {
    icon: "storefront",
    title: "At your place",
    items: [
      "Business Data Audit, $350. About two hours. You show me where customer info and files live, and I don't change anything.",
      "Small-team AI training, $750. A half day with your people, on the work you already do.",
    ],
  },
  {
    icon: "devices",
    title: "By screen share",
    items: [
      "Google Business Profile cleanup, $500. You stay the owner and approve every change.",
      "One-on-one AI training, $150 for 90 minutes.",
      "Websites, from $222 for one page.",
    ],
  },
];

const checks = [
  "The phone number is one you answer.",
  "The hours are right, including holidays.",
  "The website link opens your own site.",
  "The service area lists places you really go, not half the state.",
  "The newest photo is from this year.",
];

const linkClass = "text-primary underline underline-offset-4 hover:text-primary/80";

export default function ServiceAreaPage() {
  return (
    <div className="z-10 mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 sm:px-6 md:gap-12 md:px-10 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Based in Muncy, PA</p>
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-text-main sm:text-5xl">
          Small business help in Muncy, Montoursville, and Williamsport
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          I&apos;m Jonathan Shaner. I live in Muncy and help local businesses fix their Google listing,
          their website, and the mess of files and customer info behind them. There&apos;s no storefront.
          I come to you, or we meet online.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+15703608689"
            className="flex items-center justify-center gap-3 border border-primary bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-background transition-all hover:bg-transparent hover:text-primary"
          >
            <MaterialIcon icon="call" className="text-[18px]" />
            Call 570-360-8689
          </a>
          <Link
            href="/free-audit"
            className="flex items-center justify-center border border-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-background"
          >
            Get a Free Audit
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-4 border-t border-grid-line/50 pt-6 md:pt-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-text-main">Where I go</h2>
        <p className="max-w-3xl leading-relaxed text-text-muted">
          Mostly {towns[0]}, {towns[1]}, and {towns[2]}. I also take work across these counties:
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {counties.map((county) => (
            <li key={county} className="border border-grid-line bg-surface/30 px-4 py-3 text-sm text-text-main">
              {county} County
            </li>
          ))}
        </ul>
        <p className="text-sm text-text-muted">Farther out? The Data Audit and everything in the screen-share list below still work.</p>
      </section>

      <section className="flex flex-col gap-6 border-t border-grid-line/50 pt-6 md:pt-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-text-main">What we do in person, and what we do online</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {work.map((group) => (
            <div key={group.title} className="border border-grid-line bg-surface/30 p-6">
              <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold text-text-main">
                <MaterialIcon icon={group.icon} className="text-primary" />
                {group.title}
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-text-muted">
          The Data Audit can be done by screen share too.{" "}
          <Link href="/services" className={linkClass}>See all services and prices</Link>
        </p>
      </section>

      <section className="flex flex-col gap-4 border-t border-grid-line/50 pt-6 md:pt-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-text-main">Check your Google listing yourself</h2>
        <p className="max-w-3xl leading-relaxed text-text-muted">
          Search your business name on your phone and look at these five things. Fixing them is free.
        </p>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-text-main marker:text-primary">
          {checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-grid-line/50 pt-6 md:grid-cols-2 md:pt-8">
        <div className="border border-grid-line bg-surface/30 p-6">
          <h2 className="mb-3 text-lg font-semibold text-text-main">Contractors: put your PA number on your website</h2>
          <p className="text-sm leading-relaxed text-text-muted">
            Registered home improvement contractors in Pennsylvania must show their registration number in ads,
            contracts, estimates, and proposals. I&apos;ll check for it on any contractor&apos;s site I work on.{" "}
            <a
              href="https://www.attorneygeneral.gov/businesses-and-organizations/home-improvement-contractor-registration/frequently-asked-questions/"
              className={linkClass}
            >
              Read the Attorney General&apos;s FAQ
            </a>
          </p>
        </div>
        <div className="border border-grid-line bg-surface/30 p-6">
          <h2 className="mb-3 text-lg font-semibold text-text-main">Need a business plan or loan help? Start here</h2>
          <p className="text-sm leading-relaxed text-text-muted">
            That&apos;s not my work. The Penn State Small Business Development Center gives no-charge
            consulting to businesses in Lycoming, Clinton, Centre, and Mifflin counties.{" "}
            <a href="https://sbdc.psu.edu/consulting/" className={linkClass}>See what they do</a>{" "}or{" "}
            <a href="https://sbdc.psu.edu/contact-us/" className={linkClass}>find the Williamsport office</a>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            Veteran, Guard, Reserve, or military spouse? Penn State also has a Veterans Business Outreach
            Center with business coaching and training across Pennsylvania.{" "}
            <a href="https://vboc.psu.edu/services/" className={linkClass}>See the veteran center</a>
          </p>
        </div>
      </section>
    </div>
  );
}
