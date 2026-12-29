import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { PageLumeTopBar } from "@/components/pagelume/pagelume-top-bar";

const TITLE = "PageLume privacy policy";
const DESCRIPTION = "What PageLume stores, what leaves your phone, and how to delete it.";
const URL = "https://bibekananda.in/pagelume/privacy/";
const OG_IMAGE = "https://bibekananda.in/pagelume/og.png";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    siteName: "Bibekananda Nayak",
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

/** Keep in step with what the app does; change the date whenever the text changes. */
export default function PageLumePrivacyPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <PageLumeTopBar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 md:py-20">
        <h1 className="font-sans text-4xl font-semibold tracking-tight sm:text-5xl">Privacy policy</h1>
        <p className="mt-4 text-muted-foreground">PageLume for Android. Last updated 29 December 2026.</p>
        <article className="prose-post mt-10 break-words">
          <p>PageLume is a book reader made by Bibekananda Nayak. This page explains what the app stores, what leaves your phone, and how to stop or delete it.</p>
          <h2>In short</h2><ul>
          <li>Your books, notes and reading history stay on your phone unless you turn on sync, make a backup or share something.</li>
          <li>There is no PageLume account and no PageLume server. The developer does not receive your data.</li>
          <li>PageLume has no ads. The developer has added no analytics or crash reporting. Google’s translation library sends Google some technical data, described below.</li>
          <li>Your data is never sold.</li></ul>
          <h2>What is stored on your phone</h2>
          <p>PageLume keeps your library list, reading positions, reading time, highlights, notes, bookmarks, reviews, ratings, collections, saved words and settings in its private storage. A saved word can include the sentence around it.</p>
          <p>The app asks for access to files on your phone so it can find your books and open them. It does not upload that list of files.</p>
          <h2>What leaves your phone</h2>
          <h3>Online word lookups</h3>
          <p>English meanings come from a dictionary inside the app. While <strong>Allow online lookups</strong> is on, which it is by default, PageLume also sends what you look up to:</p>
          <ul><li><strong>Google</strong>, when <strong>Show Google results</strong> is on, which it is by default. Google Search or Google Translate opens inside the lookup window and receives the word or text you selected. Google can also set cookies there, and handles this under its own <a href="https://policies.google.com/privacy">privacy policy</a>. Links you open from those pages go to the websites behind them.</li>
          <li><strong>Free Dictionary API</strong> (dictionaryapi.dev) and <strong>Wiktionary</strong>, which receive the word or short phrase you open in the dictionary.</li>
          <li><strong>MyMemory</strong> by Translated, which receives the text you want translated and the two languages. It is used for languages that cannot be translated on the phone.</li></ul>
          <p>PageLume does not send your name, email address or the book’s title with these requests. Like any website, these services can see your IP address, and they handle requests under their own privacy policies. Avoid translating private or sensitive text this way.</p>
          <p>To stop all of these requests, turn off <strong>Allow online lookups</strong> in Settings. Kids mode turns them off too.</p>
          <h3>Translation on your phone</h3>
          <p>Other languages are translated on the phone with Google’s ML Kit. This built-in translation does not send your text to Google. Language files are downloaded from Google the first time. ML Kit also sends Google technical data, such as your phone model, Android version, app version, the languages you chose and how well the feature performed. Google explains this in its <a href="https://developers.google.com/ml-kit/android-data-disclosure">ML Kit data disclosure</a>.</p>
          <h3>Google Drive sync</h3>
          <p>This is off until you connect it. If you do, PageLume uses two Google Drive permissions:</p>
          <ul><li><strong>App data</strong> (drive.appdata): a hidden area of your Drive that holds PageLume’s copy of your book details, reading positions, reading time, highlights, notes, reviews, ratings, collections and saved words, plus your settings if you include them.</li>
          <li><strong>Files created by PageLume</strong> (drive.file): a folder called PageLume, which holds copies of book files only if you choose to copy them.</li></ul>
          <p>PageLume cannot see your other Drive files. The data moves directly between your phone and your own Google Drive. The developer cannot see it, and it is used only to keep your devices in step. It is not shared with anyone, used for advertising, or used to train AI models.</p>
          <p>PageLume’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
          <h3>Folder sync and backups</h3>
          <p>You can also sync through a folder or save a backup file. These go where you choose. They are not encrypted by PageLume, so anyone who can open that place can read them.</p>
          <h3>Reading aloud</h3>
          <p>Speech comes from the voice engine installed on your phone. Some voices need the internet and send the text to the company that makes them. PageLume marks those voices in the list.</p>
          <h3>Links and sharing</h3>
          <p>If you open a web link in a book or share a quote or a book, it goes to the app you pick.</p>
          <h2>Keeping and deleting your data</h2>
          <ul><li><strong>On your phone:</strong> data stays until you delete it or uninstall PageLume. Uninstalling does not remove your book files, backups or synced folders.</li>
          <li><strong>Stopping Drive sync:</strong> choose <strong>Disconnect Google Drive</strong> in Sync &amp; backup. You can also remove PageLume’s access in your <a href="https://myaccount.google.com/connections">Google Account</a>. Neither one deletes what is already in your Drive.</li>
          <li><strong>Deleting from Drive:</strong> on a computer, open Google Drive settings, choose <strong>Manage apps</strong>, find PageLume and delete its hidden app data. Delete the PageLume folder like any other folder.</li>
          <li><strong>Lookup services:</strong> PageLume cannot delete requests already sent to them.</li></ul>
          <h2>Security</h2><p>PageLume uses encrypted connections (HTTPS) for lookups and Google Drive. Your reading data is kept in storage that other apps cannot normally open.</p>
          <h2>Changes</h2><p>If the app starts using data differently, this page and the date at the top will be updated first.</p>
          <h2>Contact</h2><p>Questions or requests: <a href="mailto:bibekanandan892@gmail.com">bibekanandan892@gmail.com</a>.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
