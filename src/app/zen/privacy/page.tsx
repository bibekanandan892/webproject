import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";

const TITLE = "Zen privacy policy";
const DESCRIPTION = "What the Zen launcher uses, where it goes, and how to delete it.";
const URL = "https://bibekananda.in/zen/privacy/";
const OG_IMAGE = "https://bibekananda.in/zen/og.png";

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
export default function ZenPrivacyPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 md:py-20">
        <Link href="/zen/" className="text-sm text-muted-foreground hover:text-foreground">
          ← Zen
        </Link>
        <h1 className="mt-6 font-sans text-4xl font-semibold tracking-tight sm:text-5xl">Zen privacy policy</h1>
        <p className="mt-4 text-muted-foreground">Zen for Android. Last updated 1 January 2027.</p>
        <article className="prose-post mt-10 break-words">
          <p>This policy covers the Zen launcher app for Android (<code>com.bibek.zen</code>), made by Bibekananda Nayak. Questions: <a href="mailto:bibekanandan892@gmail.com">bibekanandan892@gmail.com</a>.</p>
          <h2>In short</h2>
          <ul>
          <li>Zen keeps its data on your phone.</li>
          <li>Zen has no ads and no Zen account.</li>
          <li>Zen uploads your activity only if you turn on All devices sync. It then goes to your own Google Drive, which the developer can’t see.</li>
          <li>Zen sends crash reports and usage statistics only if you say yes. They never include which apps, websites or channels you use, or anything you type.</li>
          <li>Your data is never sold.</li>
          </ul>
          <h2>What Zen uses on your phone</h2>
          <p>Most of this needs a permission or a setting that you turn on yourself. You can turn each one off again at any time.</p>
          <div className="table-wrap">
          <table>
          <tbody>
          <tr><th>What</th><th>Why</th></tr>
          <tr><td>The apps on your phone</td><td>To show and open them, and to remember your favourites, folders, tags and limits.</td></tr>
          <tr><td>App usage: which apps you used and when (Usage access)</td><td>To show your screen time, timeline and patterns.</td></tr>
          <tr><td>The app on screen, and when the screen turns on, off or is unlocked (Accessibility access, called Zen Focus)</td><td>For wait timers, limits, blocks, tags, the camera ring and screen-free breaks. See the next section.</td></tr>
          <tr><td>Websites: the site’s name, such as example.com, and when you were on it (Accessibility access, only with website time on). <strong>Not in the Google Play version</strong></td><td>To show the time you spend on each site.</td></tr>
          <tr><td>YouTube: the channel and title of a playing video, and when you watched (Notification access, only with YouTube time on)</td><td>To show your watch time and help you tag channels.</td></tr>
          <tr><td>Notifications from the apps you choose to filter: title, text and time (Notification access)</td><td>To move them out of the status bar into Zen’s inbox. Zen keeps the newest 200. Notifications from other apps are not saved.</td></tr>
          <tr><td>Calendar events: title and time (Calendar permission)</td><td>To show your next event on the home screen.</td></tr>
          <tr><td>Your birth date, and time if you add it</td><td>For the age display and birthday greeting.</td></tr>
          <tr><td>A photo you add</td><td>To show it when you hold the home screen. Zen keeps a private copy inside the app.</td></tr>
          <tr><td>Battery level, charging, temperature and similar readings</td><td>To show your battery history and health.</td></tr>
          <tr><td>Reminders, settings and any logged times you corrected</td><td>To make those features work.</td></tr>
          </tbody>
          </table>
          </div>
          <p>Your calendar events, notifications, birth date, photo, reminders and YouTube video titles are never uploaded by Zen.</p>
          <h2>Accessibility access (Zen Focus)</h2>
          <p>Zen Focus uses Android’s AccessibilityService API. Zen is not an accessibility tool. It uses this access to help you spend less time on your phone, and does nothing with it until you agree on a screen inside the app. With it, Zen:</p>
          <ul>
          <li>sees which app is open, even when Zen itself is closed;</li>
          <li>checks whether YouTube Shorts are on screen, if you turned on YouTube time or the Shorts block;</li>
          <li>reads Chrome’s address bar, in Incognito tabs too, if you turned on website time. It keeps only the site’s name, not the full address or the page. The Google Play version doesn’t have website time and doesn’t read Chrome;</li>
          <li>takes one picture of the screen when you swipe up, if you turned on Zen’s navigation gestures and their animation. The picture is used for that animation and is never saved or sent;</li>
          <li>shows its own screens over other apps, and can go back, go home, open recent apps or notifications, and lock the screen.</li>
          </ul>
          <p>Zen doesn’t use this access to read your messages, passwords or anything you type.</p>
          <h2>Google Drive sync (optional)</h2>
          <p>All devices sync is off until you turn it on and connect your Google account. Zen can then use only its own hidden folder in your Google Drive. It can’t see your other Drive files.</p>
          <p>Zen stores there:</p>
          <ul>
          <li>a timeline of when and for how long you used each app and YouTube channel, including Shorts, and each website if you use website time (not in the Google Play version), with your tags, your corrected times and screen-free time;</li>
          <li>your phone’s model, a random ID for its history, and a scrambled code that tells this phone apart from another one;</li>
          <li>your battery history, if battery backup is on. You can turn this off separately.</li>
          </ul>
          <p>If you use Zen on a computer with the same account, the phone also downloads that computer’s timeline to show your day across both.</p>
          <p>Zen may ask Google for the email address of the account you connected. It is kept on your phone, to show which account is in use.</p>
          <p>Zen’s use of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements.</p>
          <h2>Crash reports and usage statistics (optional)</h2>
          <p>Zen asks once if you want to share these. Nothing is sent unless you say yes, and you can change either one at any time in Zen’s Settings, under Crash reports and usage statistics. They go to Google Firebase, which processes them for the developer. The developer uses them only to fix and improve Zen.</p>
          <ul>
          <li><strong>Usage statistics (Google Analytics for Firebase):</strong> which of Zen’s own screens you open, which Zen features you turn on or off, when and how long Zen is open, your phone’s model, language, and Android and Zen versions, your approximate location (such as city or country), and a random ID for this installation.</li>
          <li><strong>Crash reports (Firebase Crashlytics):</strong> where in Zen’s code it failed or stopped responding, your phone’s model and state (such as free memory), the Android and Zen versions, and random installation IDs. Zen removes the error’s message first, because it could contain something personal.</li>
          </ul>
          <p>They never include the apps, websites or channels you use, your notifications, calendar, reminders or photo, or anything you type. Zen doesn’t use your advertising ID, and the statistics are not used for ads.</p>
          <p>Google keeps crash reports for 90 days. Usage statistics linked to the random ID are kept for up to 14 months. If you turn usage statistics off, Zen stops sending them and resets that ID on your phone. If you turn crash reports off, reports that were not sent yet are deleted.</p>
          <h2>Other connections</h2>
          <ul>
          <li><strong>Time check:</strong> when syncing, Zen may ask google.com for the correct time. No activity data is sent, but Google can see your IP address, as with any connection.</li>
          <li><strong>Fonts:</strong> fonts may be downloaded by Google Play services on your phone.</li>
          <li><strong>Links and web search:</strong> these open in another app, such as your browser, which has its own privacy policy.</li>
          <li><strong>Automatic tagging:</strong> if you add the optional AI model, it runs on your phone. App, site, channel and video names are not sent anywhere for it.</li>
          </ul>
          <h2>Sharing</h2>
          <p>The developer receives only the crash reports and usage statistics you choose to share, and doesn’t sell them or share them with anyone except Google, which processes them. If you turn on sync, Google stores your files under your own Google account and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>
          <h2>Security</h2>
          <p>Data on your phone is kept in Zen’s private app storage, which Android keeps apart from other apps, and Zen turns off Android’s cloud backup for it. Uploads to Google Drive and Firebase use an encrypted connection (HTTPS). No method is perfectly secure, so keep your phone locked and your Google account protected.</p>
          <h2>How long data is kept, and how to delete it</h2>
          <ul>
          <li><strong>On your phone:</strong> data stays until you delete it. Detailed battery readings are normally removed after about 90 days; daily summaries stay. If battery backup is on, readings not backed up yet are kept longer.</li>
          <li><strong>To delete everything on your phone:</strong> uninstall Zen, or clear its storage in Android’s settings. You can also delete the photo, reminders, inbox and battery history inside Zen.</li>
          <li><strong>In Google Drive:</strong> synced files stay until you delete them. Uninstalling Zen or tapping Disconnect doesn’t remove them. To delete them, open Google Drive on the web, then Settings → Manage apps → Zen → Delete hidden app data.</li>
          <li><strong>To remove Zen’s access to your Google account:</strong> open your Google Account’s list of connected third-party apps and remove Zen.</li>
          </ul>
          <p>The developer has no copy of the data on your phone or in your Google Drive, so can’t view or delete it for you, but will help you with these steps if you write to the address above. Crash reports and usage statistics carry no name or email address. To ask about them, write to the same address.</p>
          <h2>Children</h2>
          <p>Zen is not meant for children and doesn’t knowingly collect data from them.</p>
          <h2>Changes</h2>
          <p>If Zen starts to use data in a new way, this page and its date will be updated before that version is released. Where your agreement is needed, the app will ask again.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
