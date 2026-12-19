import Link from "next/link";
import { Answer, Q, Ext, Table, Checklist, Exercise, Note, PostLink } from "@/components/BlogParts";
import { gbpChecklist as checklist } from "@/lib/blog-checklists.mjs";

export default function Body() {
  return (
    <>
      <p className="post-lead">
        For a lot of local customers, your Google Business Profile is the first thing they see. It shows up before your
        website, and sometimes instead of it. It’s also the one part of local search you can edit yourself, today, for
        free. This checklist covers what to fix and in what order, and how to tell afterwards whether any of it made a
        difference.
      </p>

      <Q id="start-with-setup">Start with the setup, not the wording</Q>
      <Answer>Make sure the profile is eligible, verified and the only one for that location. Then save today’s numbers before you touch anything.</Answer>
      <p>
        Owners usually want to jump straight to the description or the photos. Hold off. Most profiles that struggle have
        a setup problem, and polishing the wording on a profile Google doesn’t trust is wasted effort.
      </p>
      <ul>
        <li>
          <strong>A real place.</strong> The address has to be somewhere you actually operate. P.O. boxes, mailbox services and
          virtual offices don’t qualify. A co-working desk only counts if it has your signage, is staffed by your people
          during business hours and receives customers.
        </li>
        <li>
          <strong>One profile per location.</strong> Search Google Maps for your business name and your phone number. Old
          duplicates, sometimes set up years ago by a former employee or an agency, split your reviews and confuse Google.
        </li>
        <li>
          <strong>Verified, with the right owner.</strong> Google decides which verification options you get, whether that’s
          a phone call, email, video or postcard, so you can’t pick. Make a note of who owns the profile and who manages it.
          If that person has left the business, sort it out now.
        </li>
      </ul>
      <p>
        All of these rules come from Google’s{" "}
        <Ext id="gbp-guidelines">guidelines for representing your business</Ext>. It’s worth reading once in full, because
        the same page decides what gets a profile suspended.
      </p>
      <p>
        <strong>Before you change anything,</strong> open the <strong>Performance</strong> view on your profile, pick the
        last three full months and write down the calls, website clicks, direction requests and profile views. Take a
        screenshot of the profile too. It takes ten minutes. Without it, you’ll never know if your changes did anything.
      </p>

      <Q id="how-local-ranking-works">How Google decides who shows up</Q>
      <Answer>Google weighs three things: relevance, distance and prominence. You can improve relevance and prominence. You can’t change distance.</Answer>
      <p>
        Google is open about the basics. Its page on{" "}
        <Ext id="gbp-ranking">improving your local ranking</Ext> names the three factors and says plainly that you can’t
        pay for a better local position.
      </p>
      <ul>
        <li><strong>Relevance</strong> is how well your profile matches the search. Complete, accurate details help here more than anything clever.</li>
        <li><strong>Distance</strong> is how far you are from the person searching, or from the place they typed. This is why you can rank well near your office and vanish across town.</li>
        <li><strong>Prominence</strong> is how well known you are, online and off. Reviews, ratings and links from other websites all feed into it.</li>
      </ul>
      <p>
        Knowing which of the three you can control saves a lot of frustration. Here’s how it breaks down:
      </p>
      <Table
        caption="What you control on a Business Profile, and what you don’t"
        head={["Factor", "What you can do", "What you can’t control"]}
        rows={[
          ["Relevance", "Choose the right categories, list your services, fill in hours and the description", "How Google reads your website and mentions of you elsewhere"],
          ["Distance", "Keep your address or service areas accurate", "Where the searcher is standing"],
          ["Prominence", "Ask every customer for a review, reply to reviews, earn real links", "What customers write, and who links to you"],
        ]}
      />

      <Q id="business-details">Get the business details right</Q>
      <Answer>Use your real name, the most specific category that’s true, the services you actually sell and the hours customers can reach you.</Answer>

      <h3>Business name</h3>
      <p>
        Use the name on your sign, your website and your invoices. Nothing more. Say you run Garcia Plumbing in Pasadena.
        Renaming the profile “Garcia Plumbing | Best Emergency Plumber Pasadena” might look like a quick win, but it breaks
        Google’s rules, anyone can report it, and it can get the profile suspended.
      </p>

      <h3>Categories</h3>
      <p>
        Google says categories affect local ranking, so choose the most specific one that fits. “Family law attorney” beats
        “Lawyer.” “Nail salon” beats “Beauty salon.” Then add extra categories only where each one is also true of the
        business as a whole. Google’s own test is a good one: finish the sentence “This business IS a…” If a category
        only describes something you offer, it belongs in your services instead.
      </p>

      <h3>Services</h3>
      <p>
        List each service you sell as its own entry, in the words your customers use. A roofer might list “roof repair,”
        “roof replacement” and “gutter installation” rather than one vague “roofing services.” Keep prices and phone numbers
        out of the service names.
      </p>

      <h3>Hours</h3>
      <p>
        Show the hours customers can actually reach you. If you work by appointment only, leave regular hours blank rather
        than inventing a schedule. Set special hours ahead of every holiday, even when you’re open as normal, so customers
        aren’t left guessing.
      </p>

      <h3>Service areas</h3>
      <p>
        If you go to your customers, list the cities or ZIP codes you serve. Google allows{" "}
        <Ext id="gbp-servicearea">up to 20 service areas</Ext>, and the whole area shouldn’t stretch much beyond about two
        hours’ drive from your base. If customers don’t come to your address, hide it and show only the service area.
      </p>

      <h3>Description</h3>
      <p>
        Explain what you do, who you do it for and how long you’ve been doing it, in plain language. Links, prices and
        promotions aren’t allowed here. Write it for a customer comparing three businesses, not for a search engine.
      </p>

      <Q id="photos-reviews">Photos and reviews</Q>
      <Answer>Post real, recent photos of your work and your premises. Ask every customer for a review the same way, with no rewards and no filtering.</Answer>

      <h3>Photos</h3>
      <p>
        Customers use photos to decide whether you look like a real, competent business. Show the outside of your premises
        so people recognize it when they arrive, the inside, your team and your actual work. Skip stock images and heavy
        filters. Google asks for photos that are in focus, well lit and not heavily edited or altered with AI. Adding a few new
        photos every month keeps the profile looking current.
      </p>

      <h3>Reviews</h3>
      <p>
        Reviews are where most businesses get into trouble, usually by accident. Google’s{" "}
        <Ext id="maps-contrib">rules on prohibited review practices</Ext> are strict, and these are the ones that catch
        people out:
      </p>
      <ul>
        <li><strong>No rewards.</strong> A discount, a free service or a gift card for a review isn’t allowed, even if you don’t ask for a positive one.</li>
        <li><strong>No filtering.</strong> Sending the review link only to customers you expect to be happy, known as review gating, breaks the rules.</li>
        <li><strong>No pressure.</strong> Don’t ask customers to review on the spot at your counter, script what they say or set review quotas for staff.</li>
        <li><strong>No staff reviews.</strong> Reviews from employees, owners or family members count as a conflict of interest.</li>
      </ul>
      <p>
        The routine that works is simple. When a job is finished, send every customer the same short message with the
        review link from your profile. Then reply to every review within a few days, critical ones included. A calm,
        specific reply to a bad review shows future customers how you handle problems.
      </p>

      <Q id="measure">Measure before and after</Q>
      <Answer>Compare the same length of time before and after your changes, using the Performance figures, and write down the date of every change.</Answer>
      <p>
        The Performance view shows calls, website clicks, direction requests, views and the searches that found you. Two
        things to know before you read too much into it. Views count each person once a day at most, so they can be lower
        than the numbers in Google’s emails. And calls only count taps on the call button, so they need a phone number on
        the profile.
      </p>
      <p>
        Give a batch of changes eight to twelve weeks, then compare against the same length of time before. If your business
        is seasonal, compare with the same months last year as well. A rise after a change doesn’t prove the change caused
        it, so use the notes column in the tracking sheet for anything else going on, like holidays, an ad campaign or a new
        competitor down the street.
      </p>

      <Exercise title="See how distance changes your results">
        <ol>
          <li>Pick one search a customer would type, like “emergency plumber.” Leave out the city.</li>
          <li>Run it in Google Maps from your premises, then from two areas you serve that are 15 to 30 minutes away. Use a private window so your own history doesn’t skew it.</li>
          <li>Write down the date, the location and the first three businesses shown each time.</li>
          <li>If you show up near your base but not across town, that’s distance, not a broken profile. Work on relevance, reviews and useful service-area pages on your website.</li>
        </ol>
      </Exercise>

      <h2 id="more-questions" className="post-h2">Two questions owners ask</h2>
      <h3>Why does my business show up near my office but not across town?</h3>
      <p>
        <strong>Because distance is one of Google’s three main factors, and it applies even to a perfect profile.</strong>{" "}
        Google shows people businesses near them. A complete profile 20 miles away can still rank below an average one
        around the corner. Run the exercise above before you change anything, so you know what you’re dealing with.
      </p>
      <h3>Should I create a separate profile for every city I serve?</h3>
      <p>
        <strong>No. Serving a city doesn’t qualify you for a profile there.</strong> A service-area business gets one profile
        with its service areas listed. You only get another profile for another real, staffed location. To reach a new city,
        add it as a service area and build a genuinely useful page for it on your website. Virtual offices set up just to
        get a second listing aren’t eligible, and they put your real profile at risk.
      </p>
      <p>
        If you want to see how a full profile and website audit fits together, there’s a{" "}
        <Link href="/services/local-seo#sample">sample Business Profile audit on the local SEO page</Link>. And if customers
        are asking AI assistants about businesses like yours, the guide to{" "}
        <PostLink slug="generative-engine-optimization">how AI search tools cite sources</PostLink> picks up where this one
        leaves off.
      </p>

      <h2 id="checklist" className="post-h2">Printable Google Business Profile checklist</h2>
      <p>Tick items off on screen, or download the PDF and the tracking sheet below.</p>
      <Checklist id="gbp" groups={checklist} />

      <Note title="Your baseline">
        <p>Fill this in before your first change, then again after eight to twelve weeks using a date range of the same length.</p>
        <Table
          caption="Baseline for calls, clicks and directions"
          head={["Metric", "Before: date range", "Before: value", "After: date range", "After: value"]}
          rows={[["Calls", "", "", "", ""], ["Website clicks", "", "", "", ""], ["Directions", "", "", "", ""], ["Profile views", "", "", "", ""]]}
        />
      </Note>
      <p className="post-next">
        <strong>Start here:</strong> save today’s Performance figures with the date, then work through “Before you edit”
        from the top.
      </p>
    </>
  );
}
