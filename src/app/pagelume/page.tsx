import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { PageLumeTopBar } from "@/components/pagelume/pagelume-top-bar";
import { PhoneShot } from "@/components/pagelume/phone-shot";

const TITLE = "PageLume: an Android book reader";
const DESCRIPTION =
  "Long-press a word and its meaning and translation open in a small window over the page. Reads EPUB, Kindle, PDF, comics and more, with no ads.";
const OG_IMAGE = "https://bibekananda.in/pagelume/og.png";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://bibekananda.in/pagelume/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://bibekananda.in/pagelume/",
    type: "website",
    siteName: "Bibekananda Nayak",
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FORMATS: { kind: string; types: string }[] = [
  { kind: "Books", types: "EPUB, MOBI, AZW, AZW3, FB2" },
  { kind: "Documents", types: "PDF, DjVu, DOC, DOCX, ODT, RTF, TXT, CHM" },
  { kind: "Comics", types: "CBZ, CBR, CB7, CBT" },
];

const MORE: { title: string; body: string }[] = [
  {
    title: "Highlights and notes",
    body: "Mark a line, write a note or drop a bookmark. Everything you mark, from every book, is collected in one place.",
  },
  {
    title: "My Dictionary",
    body: "Save a word with the sentence you found it in, and mark it as learned when it sticks.",
  },
  {
    title: "Your place on every device",
    body: "Sync through your own Google Drive or a folder you choose. It is off until you turn it on.",
  },
  {
    title: "Kids mode",
    body: "Choose the books a child can see. Everything else stays out of sight.",
  },
];

const PRIVACY: { title: string; body: string }[] = [
  {
    title: "No account, no ads",
    body: "There is no PageLume account and no PageLume server. Your books, notes and reading history stay on your phone unless you sync, back up or share them.",
  },
  {
    title: "What looking up a word sends",
    body: "Online lookups are on by default. The word or text you look up goes to Google or to an online dictionary or translation service. Turn off online lookups in Settings and PageLume uses its offline English dictionary and the languages you have downloaded. Google also receives technical data, such as your phone model, from its on-phone translator.",
  },
  {
    title: "What Google Drive sync can see",
    body: "Only PageLume’s own hidden app data and the files PageLume itself creates. It cannot see anything else in your Drive.",
  },
];

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-balance font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
      {children}
    </h2>
  );
}

function Lede({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[56ch] font-serif text-lg leading-relaxed text-muted-foreground">{children}</p>
  );
}

export default function PageLumePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <PageLumeTopBar />
      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div>
            <h1 className="text-balance font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
              Read a book without leaving it
            </h1>
            <p className="mt-6 max-w-[48ch] font-serif text-xl leading-relaxed text-body-ink">
              PageLume is an Android book reader. Long-press a word and its meaning opens in a small window over
              the page. No browser, no other app, no lost place.
            </p>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-muted-foreground">
              It opens the books already on your phone. No ads, no account, nothing to pay for.
            </p>
            <dl className="mt-9 max-w-xl divide-y divide-border border-y border-border text-sm">
              {FORMATS.map((format) => (
                <div key={format.kind} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
                  <dt className="font-medium text-foreground">{format.kind}</dt>
                  <dd className="text-muted-foreground">{format.types}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PhoneShot
            name="dictionary"
            priority
            alt="A page of Alice’s Adventures in Wonderland with the word curiosity selected. A window over the page shows how to say it and what it means."
          />
        </section>

        <section id="look-up" className="scroll-mt-20 bg-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
            <PhoneShot
              name="translate"
              className="order-last md:order-first"
              alt="The same window on its Translate tab, showing curiosity in Hindi, translated on the phone."
            />
            <div>
              <Heading>Look it up, keep reading</Heading>
              <Lede>
                Drag the window out of the way, make it bigger, or look up another word inside it. The page stays
                exactly where you left it.
              </Lede>
              <ul className="mt-8 max-w-[56ch] space-y-4 leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-semibold text-foreground">With internet,</strong> Google’s detailed
                  results open inside the window.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Without it,</strong> a built-in dictionary
                  gives English meanings, and many languages, including Hindi, translate on the phone after one
                  download.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="listen" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:py-24">
          <Heading>Comfortable for hours</Heading>
          <Lede>Listen when your eyes are tired, or change the page until it suits you.</Lede>
          <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <figure>
              <PhoneShot
                name="read-aloud"
                alt="A page being read aloud. The current sentence is highlighted and playback buttons sit below."
              />
              <figcaption className="mx-auto mt-5 max-w-[300px] text-sm leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Read aloud.</strong> Follow the highlighted
                sentence, or turn the screen off and listen.
              </figcaption>
            </figure>
            <figure>
              <PhoneShot
                name="display"
                alt="Display settings open over a page, with five themes, a choice of fonts, text size and spacing."
              />
              <figcaption className="mx-auto mt-5 max-w-[300px] text-sm leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Your page, your way.</strong> Five themes,
                several fonts or one of your own, and control over size and spacing.
              </figcaption>
            </figure>
            <figure>
              <PhoneShot name="night" alt="A page in the Night theme, with soft grey text on black." />
              <figcaption className="mx-auto mt-5 max-w-[300px] text-sm leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Night reading.</strong> Soft grey on black, and
                brightness that can go lower than your phone’s own minimum.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
            <div>
              <Heading>Your books, in order</Heading>
              <Lede>
                PageLume finds the books on your phone and opens on the ones you are reading. Group the rest into
                collections.
              </Lede>
              <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {MORE.map((item) => (
                  <div key={item.title}>
                    <dt className="font-semibold text-foreground">{item.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <PhoneShot name="library" alt="The library, listing five classic novels with their covers and authors." />
          </div>
        </section>

        <section id="privacy" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:py-24">
          <Heading>Privacy in plain words</Heading>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {PRIVACY.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-foreground">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/pagelume/privacy/"
            className="mt-10 inline-block font-medium text-accent-strong underline underline-offset-4"
          >
            Read the full privacy policy
          </Link>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="font-sans text-2xl font-semibold tracking-tight">Getting PageLume</h2>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
              PageLume is a personal project for Android 8 and newer. It isn’t on Google Play, and there is no public
              download. For questions, write to{" "}
              <a
                href="mailto:bibekanandan892@gmail.com?subject=PageLume"
                className="font-medium text-accent-strong underline underline-offset-4"
              >
                bibekanandan892@gmail.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
