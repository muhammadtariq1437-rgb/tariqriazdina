import Link from "next/link";
import { Answer, Q, Src, Table, Checklist, Exercise, Note } from "@/components/BlogParts";
import { gbpChecklist as checklist } from "@/lib/blog-checklists.mjs";


export default function Body() {
  return (
    <>
      <p className="post-lead">
        A Google Business Profile (the listing that shows your business on Google Search and Maps) is the part of local
        search you can edit directly. This checklist helps you audit your own profile in an afternoon, fix what Google’s
        rules ask for, and record a dated baseline so you can tell whether the changes helped. Every rule below links to the
        Google help page it comes from. Google changes these features, so treat each one as correct on the date shown and
        recheck before acting.
      </p>

      <Q id="before-editing">What should you check before editing a profile?</Q>
      <Answer>Check that the business is eligible and the profile is verified. Then save today’s numbers before changing anything.</Answer>
      <p>
        Most profile problems start with the setup, not the wording. Fixing a description on a profile that shouldn’t exist,
        or that Google can’t verify, wastes the afternoon.
      </p>

      <h3>Eligibility</h3>
      <ul>
        <li>
          The profile must represent a real location. Google does not accept P.O. boxes or remote mailboxes, and a virtual
          office, a rented mailing address you don’t operate from, “isn’t eligible for a Business Profile.”{" "}
          <Src id="gbp-guidelines" />
        </li>
        <li>
          A co-working desk only qualifies if the office has clear signage, receives customers and is staffed by your own
          people during business hours. <Src id="gbp-guidelines" />
        </li>
        <li>
          “There should only be one profile per business”: one per real location. Search Google and Maps for your
          name and phone number to find duplicates before you start. <Src id="gbp-guidelines" />
        </li>
      </ul>

      <h3>Verification</h3>
      <p>
        You can’t choose how you verify. Google says verification methods “are automatically determined by Google and
        can’t be changed,” and they depend on the business type, public information, region and hours. The options include
        phone or text, email, a video recording, a live video call and a postcard by mail. After you complete the steps, Google’s verification review can take up to five business days. <Src id="gbp-verify" />{" "}
        Photos and performance data only appear on verified profiles, so finish this step first.{" "}
        <Src id="gbp-perf" />
      </p>

      <h3>Record a baseline</h3>
      <p>
        Before editing, open <strong>Performance</strong> on the profile, choose the last full three months and save the figures
        for calls, website clicks, directions and views in the tracking sheet below, with today’s date. Screenshot the
        profile as it looks now. Without a “before,” every later change is a guess.
      </p>

      <Q id="relevance-distance-prominence">How do relevance, distance and prominence affect local results?</Q>
      <Answer>Google bases local results mainly on relevance, distance and prominence. You can improve two of them, but not distance.</Answer>
      <p>
        Google says local results “are mainly based on relevance, distance, and popularity,” and explains the third
        factor under the heading “Prominence.” It also says “there’s no way to request or pay for a better local
        ranking.” <Src id="gbp-ranking" />
      </p>
      <ul>
        <li><strong>Relevance</strong>: “how well a Business Profile matches what someone is searching for.” Google’s advice is complete and detailed business information.</li>
        <li><strong>Distance</strong>: “how far each business is from the customer who’s searching.” If a customer doesn’t share where they are, Google “uses what it knows about their location.”</li>
        <li><strong>Prominence</strong>: how well known the business is, based partly on how many websites link to it and how many reviews it has. Google says “more reviews and positive ratings can help.” <Src id="gbp-ranking" /></li>
      </ul>
      <p>The table separates what an owner can change from what they can’t. It is a planning aid, not a list of ranking weights.</p>
      <Table
        caption="What a profile owner controls, and what they don’t"
        head={["Factor", "You can change", "Outside your control"]}
        rows={[
          ["Relevance", "Categories, services, description, hours, photos", "Which category Google detects from your website and mentions"],
          ["Distance", "Accurate address or service area", "Where the searcher is, and the place they type"],
          ["Prominence", "Asking every customer for a review; replying to reviews; earning genuine links", "What customers write; which sites link to you"],
          ["Verification", "Supplying accurate, consistent details", "Which verification methods Google offers you"],
        ]}
      />

      <Q id="categories-services-hours">Which categories, services, business hours and service areas fit?</Q>
      <Answer>Use the most specific true category, list the services you sell, and publish the hours customers can reach you.</Answer>

      <h3>Categories</h3>
      <p>
        Google says the categories you select affect your local ranking. Pick a primary category that is specific, such as
        “Nail salon” rather than “Salon,” and add other categories only where each one is also true. You can’t create a new
        category, and changing categories may trigger re-verification. <Src id="gbp-category" />{" "}
        Google’s guidelines also ask you to “choose the fewest number of categories it takes to describe your overall core
        business.” <Src id="gbp-guidelines" />
      </p>
      <p>
        A useful test from the same guidelines: finish the sentence “This business IS a …” Use categories that complete
        it, not ones that only describe something you offer.
      </p>

      <h3>Services</h3>
      <p>
        Businesses in some categories can list services, choosing from suggestions or adding custom ones, with optional
        descriptions and prices. Google automatically rejects custom services that violate policy, and asks you to keep prices,
        phone numbers and personal information out of custom service names. <Src id="gbp-services" /> Write each service the way customers say it, one service per entry.
      </p>

      <h3>Hours</h3>
      <p>
        Publish regular customer-facing hours. Businesses that operate only by appointment, or with varied schedules,
        shouldn’t provide hours. <Src id="gbp-guidelines" /> Use special hours for holidays and closures of up to six days in a row, and Google suggests
        confirming holiday hours even when they don’t change. <Src id="gbp-special-hours" />
      </p>

      <h3>Service areas</h3>
      <p>
        If you visit customers, you can set up to 20 service areas by city, postal code or other area. The overall area
        shouldn’t extend beyond about two hours’ drive from your base. Service areas are listed areas, not a radius, and
        edits can take up to 48 hours to appear. <Src id="gbp-servicearea" />{" "}
        If you don’t serve customers at your address, Google asks you to remove it and list only your service
        area. <Src id="gbp-servicearea" />
      </p>

      <h3>Name and description</h3>
      <p>
        The business name must match the real-world name on your signage and website. Adding keywords, locations or
        slogans isn’t permitted and can lead to suspension. The description can explain services and history but can’t
        include links, prices or promotions. <Src id="gbp-guidelines" />
      </p>

      <Q id="photos-reviews">How should you manage photos and request genuine reviews?</Q>
      <Answer>Post real, recent photos. Ask every customer for a review the same way, with no reward and no filtering.</Answer>

      <h3>Photos</h3>
      <ul>
        <li>Photos: JPG or PNG, 10 KB to 5 MB, recommended 720 × 720 pixels, minimum 250 × 250. Videos: up to 30 seconds, up to 75 MB, at least 720p. <Src id="gbp-photos" /></li>
        <li>Google asks for photos that are in focus, well lit and free of “significant alterations or excessive use of filters or AI.” <Src id="gbp-photoguide" /></li>
        <li>Google suggests at least three photos of each type that fits your business, such as exterior, interior, products or the services you offer. <Src id="gbp-photoguide" /></li>
      </ul>

      <h3>Reviews</h3>
      <p>
        Share the review link or QR code from your profile, and reply to reviews. <Src id="gbp-reviews" /> The rules on how you ask are strict:
      </p>
      <ul>
        <li>Offering free or discounted goods or services in exchange for reviews “is considered fake &amp; misleading content and is strictly prohibited.” <Src id="gbp-reviews" /></li>
        <li>Merchants may not “discourage or prohibit negative reviews, or selectively solicit positive reviews from customers.” Asking only the customers you expect to be happy breaks this rule. <Src id="maps-contrib" /></li>
        <li>Merchants shouldn’t pressure customers to review on the premises, ask for specific content, or ask staff to collect a set number of reviews. Reviews based on a conflict of interest, such as from employees, are also not allowed. <Src id="maps-contrib" /></li>
      </ul>
      <p>
        A practical routine: send the same short message with the review link to every customer when a job is finished,
        and reply to every review within a week, including the critical ones.
      </p>

      <Q id="did-it-help">How can you tell whether the changes helped?</Q>
      <Answer>Compare the same date range before and after, using Performance data. Log each change with its date.</Answer>
      <p>
        The Performance report shows interactions, searches, views, calls, website clicks, directions and, where they
        apply, messages and bookings. A few details matter when you compare: <Src id="gbp-perf" />
      </p>
      <ul>
        <li><strong>Views</strong> count unique people, at most once per person per day, so they can be lower than the numbers in Google’s emails.</li>
        <li><strong>Searches</strong> update at the start of each month and can take up to five days to appear.</li>
        <li><strong>Calls</strong> count taps on the call button, so they need a phone number on the profile.</li>
        <li>You can download a performance spreadsheet from Business Profile Manager for one or more profiles.</li>
      </ul>
      <p>
        Wait 8–12 weeks after a batch of changes, then compare it with the same length of time before. Compare against
        the same months last year as well if your business is seasonal. A rise after a change doesn’t prove the change
        caused it. Note holidays, weather, advertising and competitor openings in the sheet’s notes column.
      </p>

      <Exercise title="Check how distance changes what customers see">
        <ol>
          <li>Pick one search a customer would type, such as “emergency plumber.” Don’t add a city.</li>
          <li>Run it on Google Maps from your premises, then from two areas you serve 15–30 minutes away. Sign out, or use a private window, so your history doesn’t skew the results.</li>
          <li>Record the date, time, device, location and the businesses shown in the first three results for each place.</li>
          <li>If you appear near your base but not across town, that is distance, not necessarily a fault in your profile. Focus on relevance and prominence, and on service pages for those areas on your website.</li>
        </ol>
      </Exercise>

      <h2 id="more-questions" className="post-h2">Two questions owners often ask</h2>
      <h3>Why does my Google Business Profile show up near my office but disappear across town?</h3>
      <p>
        <strong>Local results vary by searcher location. Distance can matter even when the profile is complete.</strong> Google lists distance as one of the three main factors and uses the searcher’s
        location when it knows it. <Src id="gbp-ranking" /> Run the comparison in the exercise above before changing the
        profile. A complete profile far from the searcher can still rank below a nearby one.
      </p>
      <h3>Should I create a separate Google profile for every city I serve?</h3>
      <p>
        <strong>Serving a city alone does not qualify a business for another profile.</strong> A service-area business gets
        one profile for its central office with a service area. Separate profiles are allowed only for separate locations with their
        own staff and service areas. Virtual offices don’t qualify. <Src id="gbp-guidelines" /> To reach another city, add
        it as a service area and build a useful page for it on your own website.
      </p>
      <p>
        For a sample audit of a full profile and website together, see the{" "}
        <Link href="/services/local-seo#sample">sample Business Profile audit on the local SEO page</Link>.
      </p>

      <h2 id="checklist" className="post-h2">Printable Google Business Profile checklist</h2>
      <p>Tick each item on screen, or download the PDF and the tracking sheet at the end of this guide.</p>
      <Checklist id="gbp" groups={checklist} />

      <Note title="Your dated baseline">
        <p>Fill this in before your first change, then again after 8–12 weeks with the same length of date range.</p>
        <Table
          caption="Baseline for calls, clicks and directions"
          head={["Metric", "Before: date range", "Before: value", "After: date range", "After: value"]}
          rows={[["Calls", "", "", "", ""], ["Website clicks", "", "", "", ""], ["Directions", "", "", "", ""], ["Profile views", "", "", "", ""]]}
        />
      </Note>
      <p className="post-next">
        <strong>Next step:</strong> Today, save your current Performance figures with the date. Then fix the first unticked
        item in “Before you edit.”
      </p>
    </>
  );
}
