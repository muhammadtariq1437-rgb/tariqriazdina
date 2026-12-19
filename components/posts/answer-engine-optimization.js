import Link from "next/link";
import { Answer, Q, Src, Table, Checklist, Exercise, Note, PostLink } from "@/components/BlogParts";
import { aeoChecklist as editing } from "@/lib/blog-checklists.mjs";


export default function Body() {
  return (
    <>
      <p className="post-lead">
        Answer engine optimization (AEO) is the practice of writing pages so that a question gets a clear, direct answer
        that a reader, or a search feature, can use on its own. This guide works through a real passage from this site,
        shows each edit, and explains what featured snippets, AI Overviews and structured data can and can’t do. The
        rewrite is an editing example only. It is not evidence that any ranking changed.
      </p>

      <Q id="aeo-seo-geo">How does AEO differ from SEO and GEO?</Q>
      <Answer>SEO covers the whole site, AEO covers how each answer is written, and GEO covers how AI tools cite pages.</Answer>
      <p>
        Search engine optimization (SEO) is the broad work of helping a site get found in search. AEO narrows the focus to the
        wording and structure of answers to specific questions. Generative engine optimization (GEO) looks at whether AI
        tools retrieve and link to your pages.
      </p>
      <p>
        Google treats both terms as part of SEO. It describes AEO and GEO as terms “used to describe work specifically
        focused on improving visibility in AI search experiences,” and adds that “optimizing for generative AI search is
        optimizing for the search experience, and thus still SEO.” <Src id="gs-ai" /> The value of AEO is the editing
        discipline, not a separate set of tricks.
      </p>
      <Table
        caption="SEO, AEO and GEO compared"
        head={["", "SEO", "AEO", "GEO"]}
        rows={[
          ["Main question", "Can people find this site in search?", "Does this page answer the question clearly?", "Do AI tools use and link to this page?"],
          ["Unit of work", "Site and pages", "A single answer", "A claim and its citation"],
          ["What you check", "Indexing, rankings, clicks", "Whether readers understand and act", "Mentions, cited URLs, whether sources support claims"],
        ]}
      />
      <p>
        For a method of checking citations across ChatGPT, Gemini and Perplexity, see the guide to{" "}
        <PostLink slug="generative-engine-optimization">testing how AI tools cite sources (GEO)</PostLink>.
      </p>

      <Q id="snippets-vs-overviews">How do featured snippets and AI Overviews differ?</Q>
      <Answer>A featured snippet quotes one page’s text. An AI Overview is a generated answer with links to supporting pages.</Answer>
      <Table
        caption="Featured snippets and AI Overviews compared"
        head={["", "Featured snippet", "AI Overview"]}
        rows={[
          ["What it shows", "A passage from one page, shown above that page’s link", "A generated response, with links to several pages that support it"],
          ["How content is chosen", "Google’s systems decide whether a page makes a good featured snippet", "Google retrieves pages from its index (grounding) and may run related searches (query fan-out)"],
          ["Can you request it?", "No: “You can’t” mark a page as a featured snippet", "No special markup or file is needed or used"],
          ["Eligibility", "Snippets allowed on the page", "Page indexed and eligible to show with a snippet"],
          ["Opt-out controls", "nosnippet, data-nosnippet, max-snippet", "See Google’s guidance on controlling generative AI use"],
        ]}
      />
      <p>
        Sources: featured snippets <Src id="gs-snippets" />; AI Overviews and AI Mode <Src id="gs-ai" />. Clicking a
        featured snippet takes readers straight to the quoted section of the page when the browser supports it.{" "}
        <Src id="gs-snippets" /> For AI features, Google says you don’t need to break content into “chunks” or rewrite
        it in a special way for AI systems. <Src id="gs-ai" />
      </p>

      <Q id="rewrite">How would you rewrite a vague answer? Show the edits.</Q>
      <Answer>Answer first, then name the factors, then say what a specific answer needs. Keep the parts that were already true.</Answer>
      <p>
        The passage below is the answer to “How much do SEO services cost?” in the FAQ on this site’s SEO services page,
        copied word for word on December 18, 2026. It is used here as an editing example. The rewrite is a proposal and
        has not been published on that page.
      </p>

      <figure className="post-example">
        <figcaption>Before: published text</figcaption>
        <blockquote>
          <p>
            <mark data-n="1">It depends</mark> on <mark data-n="2">how competitive your market is and how much your site needs</mark>.{" "}
            <mark data-n="3">After a free strategy call I propose a fixed scope, either a one-off audit and roadmap or a monthly engagement, so you know the cost before you commit.</mark>
          </p>
        </blockquote>
        <ol className="post-notes">
          <li><strong>Weak opening.</strong> “It depends” spends the first words on a hedge. A reader who stops there learns nothing.</li>
          <li><strong>Real factors, unexplained.</strong> Competition and site condition are the right drivers, but the reader can’t tell what they mean for their own case.</li>
          <li><strong>Keep.</strong> This is specific and true: how pricing works and when the reader learns the cost. It stays.</li>
          <li><strong>Missing.</strong> Nothing says what information a reliable estimate needs, so the reader can’t prepare.</li>
        </ol>
      </figure>

      <figure className="post-example post-example-after">
        <figcaption>After: proposed rewrite</figcaption>
        <blockquote>
          <p>
            <mark data-n="A">The cost depends mainly on three things: how much work your website needs, how many competitors target the same searches, and whether you need a one-off audit or ongoing monthly work.</mark>{" "}
            <mark data-n="B">A reliable estimate needs your website address, the services and places you want to be found for, and the competitors you most often lose work to.</mark>{" "}
            <mark data-n="C">After a free strategy call I propose a fixed scope, either a one-off audit and roadmap or a monthly engagement, so you know the cost before you commit.</mark>
          </p>
        </blockquote>
        <ol className="post-notes" type="A">
          <li><strong>Direct answer.</strong> The first sentence names the cost drivers, so it works on its own. “Market” becomes “competitors who target the same searches,” which a reader can picture.</li>
          <li><strong>Context.</strong> Says what information a specific estimate needs, so the reader can prepare before asking.</li>
          <li><strong>Evidence of process, kept as written.</strong> The original commitment is unchanged. No fees, timelines or results were added, because none are published.</li>
        </ol>
      </figure>
      <p>
        The rewrite is longer, and that is acceptable. The test is whether every added sentence gives the reader something
        they can use. A business that does publish price ranges could add one after sentence A, with the date it was
        set.
      </p>
      <p>
        The <Link href="/services/aeo#sample">AEO service page has a second before-and-after sample</Link>, with
        placeholders instead of real details, if you want to compare another type of answer.
      </p>

      <Q id="format">When should you use a paragraph, numbered list or comparison table?</Q>
      <Answer>Use a paragraph for one idea, a numbered list for steps in order, and a table to compare options point by point.</Answer>
      <Table
        caption="Choosing a format for an answer"
        head={["Format", "Use it when", "Example question"]}
        rows={[
          ["Paragraph", "The answer is one idea with a reason", "“Do you work with businesses outside the US?”"],
          ["Numbered list", "The reader must do things in order", "“How do I verify my Google Business Profile?”"],
          ["Bulleted list", "Several items, in no particular order", "“What should I bring to the first meeting?”"],
          ["Comparison table", "Two or more options compared on the same points", "“Audit or monthly support: which fits?”"],
        ]}
      />
      <p>
        Questions about a Google Business Profile often need steps and a checklist rather than prose. The{" "}
        <PostLink slug="google-business-profile-optimization-checklist">Google Business Profile checklist</PostLink> shows
        that format in full.
      </p>

      <h3>What structured data can and can’t do</h3>
      <p>
        Structured data is code that describes a page’s content in a standard format, such as marking up an article’s
        author and date. Google uses it “to understand the content of the page” and to make pages eligible for rich results. <Src id="gs-sd-intro" />{" "}
        For articles, Google’s Article markup lets you link the author to “a web page that uniquely identifies the author,”
        such as an about page; this guide’s byline does that. <Src id="gs-article" /> It has limits:
      </p>
      <ul>
        <li>It enables a feature but “does not guarantee that it will be present.” <Src id="gs-sd-policies" /></li>
        <li>A structured data manual action removes rich-result eligibility; it “doesn’t affect how the page ranks.” <Src id="gs-sd-policies" /></li>
        <li>It isn’t required for AI Overviews or AI Mode, and there is “no special schema.org markup you need to add.” <Src id="gs-ai" /></li>
        <li>Google’s guidelines say: “Don’t mark up content that is not visible to readers of the page.” <Src id="gs-sd-policies" /></li>
      </ul>

      <Q id="check">How can you check whether a revised answer helps readers?</Q>
      <Answer>Ask real readers to explain it back. Then compare the page’s Search Console data for matching periods.</Answer>
      <h3>Reader check</h3>
      <p>
        Show the old and new versions to three people who match your customers, one at a time. Ask what the answer means for
        them and what they would do next. If they can explain it in their own words and know their next step, the rewrite
        works for readers, whatever happens in search. It is a practical version of a question Google suggests asking
        about your content: “Will someone reading your content leave feeling like they’ve had a satisfying
        experience?” <Src id="gs-helpful" />
      </p>
      <h3>Search Console check</h3>
      <p>
        In Search Console’s Performance report, filter to the page and compare the same length of time before and after the
        change. Clicks, impressions, click-through rate and average position are available, grouped by query, page,
        country, device, search appearance or date. <Src id="sc-perf" /> Search Console’s Generative AI performance and
        Insights reports show how your content performs in AI Overviews and AI Mode, including the groups of queries that
        led to your site appearing. <Src id="gs-ai" />
      </p>
      <p>
        Keep the results in proportion. Search results depend on the time, place, device and history of the person
        searching. <Src id="sc-perf" /> A change in clicks after an edit can have other causes, such as seasonality or
        competitors. Record it as an observation, not proof.
      </p>

      <Exercise title="Rewrite one answer from your own site">
        <ol>
          <li>Pick the question customers ask most often before buying. Copy your current answer and date it.</li>
          <li>Mark the first sentence: does it answer the question on its own? If not, rewrite it so it does.</li>
          <li>Add one sentence that tells the reader what they would need for a specific answer.</li>
          <li>Check every claim against the editing checklist below, and remove anything you can’t stand behind.</li>
          <li>Run the reader check with three people before publishing.</li>
        </ol>
      </Exercise>

      <h2 id="more-questions" className="post-h2">Two questions owners often ask</h2>
      <h3>How do I answer a pricing question when every project is different?</h3>
      <p>
        <strong>Name the main cost drivers first. Then explain what information a reliable estimate needs.</strong> The
        worked rewrite above does exactly that with a real passage. It adds no fees or outcomes, because none are published.
        If you publish ranges, date them and say what they include.
      </p>
      <h3>Will a short answer or schema markup guarantee a featured snippet?</h3>
      <p>
        <strong>No. Clear wording helps readers, but Google decides which results receive a featured snippet.</strong>{" "}
        Google says you can’t mark a page as a featured snippet; its systems decide. <Src id="gs-snippets" /> Structured
        data doesn’t guarantee any search feature either. <Src id="gs-sd-policies" />
      </p>

      <h2 id="editing-checklist" className="post-h2">Answer editing checklist</h2>
      <p>Use it on one answer at a time. A printable PDF is in the downloads at the end of this guide.</p>
      <Checklist id="aeo" groups={editing} />
      <Note title="Keep a record">
        <p>Save the before and after text, the publish date and the matching Search Console periods together, so the comparison can be repeated.</p>
      </Note>
      <p className="post-next">
        <strong>Next step:</strong> Rewrite the answer to your most-asked customer question using the checklist, and ask
        three customers to explain it back before you publish.
      </p>
    </>
  );
}
