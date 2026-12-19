import Link from "next/link";
import { Answer, Q, Ext, Table, Checklist, Exercise, Note, PostLink } from "@/components/BlogParts";
import { aeoChecklist as editing } from "@/lib/blog-checklists.mjs";

export default function Body() {
  return (
    <>
      <p className="post-lead">
        A lot of searches now end on the results page. Google shows an AI Overview or a featured snippet, the searcher gets
        their answer and moves on. Answer engine optimization (AEO) is about writing your pages so that when someone asks a
        question, your answer is clear enough to be the one that gets used. This guide shows what that looks like in
        practice, using a real answer from this site and every edit made to it.
      </p>

      <Q id="aeo-seo-geo">How AEO differs from SEO and GEO</Q>
      <Answer>SEO is about getting your site found. AEO is about how each answer on a page is written. GEO is about whether AI tools link to you.</Answer>
      <p>
        The three overlap, and the labels matter less than the work. SEO covers the whole site: technical health, content,
        links and rankings. AEO zooms in on individual answers, the paragraph under a question that a reader, or Google,
        might lift on its own. Generative engine optimization (GEO) looks at what ChatGPT, Gemini and Perplexity say and
        which pages they cite.
      </p>
      <p>
        Google treats all of it as SEO. Its{" "}
        <Ext id="gs-ai">guidance on generative AI features in Search</Ext> says there are no special tricks or markup needed
        for AI Overviews, and that you don’t need to chop your content into chunks for AI systems. That’s good news. AEO
        isn’t a hack. It’s an editing discipline: answer the question first, then explain.
      </p>
      <Table
        caption="SEO, AEO and GEO at a glance"
        head={["", "SEO", "AEO", "GEO"]}
        rows={[
          ["The question", "Can people find this site?", "Does this page answer the question clearly?", "Do AI tools use and link to this page?"],
          ["What you work on", "The whole site", "One answer at a time", "Claims and the sources behind them"],
          ["What you check", "Rankings, clicks, enquiries", "Whether readers understand and act", "Mentions and cited links"],
        ]}
      />
      <p>
        If you want to check what AI assistants say about your business, the guide to{" "}
        <PostLink slug="generative-engine-optimization">generative engine optimization (GEO)</PostLink> has a simple test you
        can run in an hour.
      </p>

      <Q id="snippets-vs-overviews">Featured snippets and AI Overviews</Q>
      <Answer>A featured snippet quotes one page word for word. An AI Overview writes its own answer and links to the pages behind it.</Answer>
      <p>
        <strong>Featured snippets</strong> have been around for years. Google picks a passage from one page and shows it above
        that page’s link. Click it, and you’re often taken straight to the quoted section. You can’t ask for one. Google’s{" "}
        <Ext id="gs-snippets">featured snippets documentation</Ext> is clear that its systems decide.
      </p>
      <p>
        <strong>AI Overviews</strong> work differently. Google writes an answer, drawing on several pages from its index, and
        links to the ones that support it. It may also run related searches behind the scenes to fill gaps. Your page doesn’t
        need anything special to be included beyond being indexed and allowed to show a snippet.
      </p>
      <p>
        For both, the same thing helps: a direct answer near the top of the section, under a heading that matches the
        question.
      </p>

      <Q id="rewrite">A real rewrite, with every edit explained</Q>
      <Answer>Lead with the answer, explain what it depends on, tell the reader what they’d need for a specific answer, and keep what was already good.</Answer>
      <p>
        Here’s the answer to “How much do SEO services cost?” from the FAQ on this site’s{" "}
        <Link href="/services/seo">SEO services page</Link>, copied word for word. It’s not a bad answer. But it can be
        better, and the edits show the method.
      </p>

      <figure className="post-example">
        <figcaption>Before: the published answer</figcaption>
        <blockquote>
          <p>
            <mark data-n="1">It depends</mark> on <mark data-n="2">how competitive your market is and how much your site needs</mark>.{" "}
            <mark data-n="3">After a free strategy call I propose a fixed scope, either a one-off audit and roadmap or a monthly engagement, so you know the cost before you commit.</mark>
          </p>
        </blockquote>
        <ol className="post-notes">
          <li><strong>Weak opening.</strong> “It depends” spends the first two words on a hedge. Someone skimming learns nothing.</li>
          <li><strong>The right factors, but vague.</strong> Competition and the state of the site really do drive cost, but the reader can’t tell what that means for them.</li>
          <li><strong>Keep this.</strong> It’s specific and true: how pricing works and when you find out the cost.</li>
          <li><strong>Missing.</strong> Nothing tells the reader what they’d need to get a real estimate.</li>
        </ol>
      </figure>

      <figure className="post-example post-example-after">
        <figcaption>After: the proposed rewrite</figcaption>
        <blockquote>
          <p>
            <mark data-n="A">The cost depends mainly on three things: how much work your website needs, how many competitors target the same searches, and whether you need a one-off audit or ongoing monthly work.</mark>{" "}
            <mark data-n="B">A reliable estimate needs your website address, the services and places you want to be found for, and the competitors you most often lose work to.</mark>{" "}
            <mark data-n="C">After a free strategy call I propose a fixed scope, either a one-off audit and roadmap or a monthly engagement, so you know the cost before you commit.</mark>
          </p>
        </blockquote>
        <ol className="post-notes" type="A">
          <li><strong>A real answer up front.</strong> The first sentence names the cost drivers and works on its own. “Your market” becomes “competitors who target the same searches,” which is easier to picture.</li>
          <li><strong>Something useful to do.</strong> The reader now knows what to have ready before asking for a quote.</li>
          <li><strong>Kept as written.</strong> No prices, timelines or promises were added, because none are published.</li>
        </ol>
      </figure>
      <p>
        The new version is longer, and that’s fine. Length isn’t the problem. Filler is. Every sentence added here gives the
        reader something they can use. If your business does publish price ranges, add one after the first sentence, with
        the date you set it.
      </p>
      <p>
        This rewrite is an editing example. It hasn’t been published on the service page, and it says nothing about rankings.
        The <Link href="/services/aeo">AEO services page</Link> shows how this kind of work fits into a wider plan.
      </p>

      <Q id="format">Paragraph, list or table?</Q>
      <Answer>One idea gets a paragraph. Steps in order get a numbered list. Options compared on the same points get a table.</Answer>
      <p>
        Format is part of the answer. A good answer crammed into the wrong shape is still hard to use. A quick way to decide:
      </p>
      <Table
        caption="Choosing a format for an answer"
        head={["Format", "Use it when", "Example question"]}
        rows={[
          ["Paragraph", "The answer is one idea and a reason", "“Do you work with businesses outside the US?”"],
          ["Numbered list", "The reader has to do things in order", "“How do I verify my Google Business Profile?”"],
          ["Bulleted list", "Several items, in no particular order", "“What should I bring to the first meeting?”"],
          ["Table", "Two or more options compared on the same points", "“Audit or monthly support: which fits?”"],
        ]}
      />
      <p>
        Step-by-step questions often need a checklist rather than prose. The{" "}
        <PostLink slug="google-business-profile-optimization-checklist">Google Business Profile checklist</PostLink> is a good
        example of that format.
      </p>

      <h3>What structured data can and can’t do</h3>
      <p>
        Structured data, or schema markup, is code that describes your page to search engines: this is an article, this is
        the author, this is the date. It helps Google understand the page and can make it eligible for rich results. It’s
        worth doing, but it isn’t magic. Google’s{" "}
        <Ext id="gs-sd-policies">structured data guidelines</Ext> make a few limits clear:
      </p>
      <ul>
        <li>It makes a page eligible for a feature. It doesn’t guarantee you’ll get it.</li>
        <li>It isn’t required for AI Overviews or AI Mode.</li>
        <li>It must describe content readers can actually see on the page. Marking up hidden content breaks the rules.</li>
      </ul>

      <Q id="check">How to tell if the rewrite helped</Q>
      <Answer>First ask a few real readers to explain the answer back. Then compare the page’s Search Console data before and after.</Answer>
      <h3>The reader test</h3>
      <p>
        Show the old and new versions to three people who are like your customers, one at a time. Ask what the answer means
        for them and what they’d do next. If they can explain it in their own words and know their next step, the rewrite
        works, whatever happens in search.
      </p>
      <h3>The Search Console check</h3>
      <p>
        In Search Console’s Performance report, filter to the page and compare the same length of time before and after the
        change. Look at clicks, impressions and the queries that brought people in. Search Console also reports how your
        content appears in Google’s AI features.
      </p>
      <p>
        Keep the results in perspective. Clicks rise and fall with seasons, competitors and Google’s own updates. Treat a
        change after an edit as a clue, not proof.
      </p>

      <Exercise title="Rewrite one answer on your own site">
        <ol>
          <li>Pick the question customers ask most before they buy. Copy your current answer and date it.</li>
          <li>Read only the first sentence. Does it answer the question on its own? If not, rewrite it so it does.</li>
          <li>Add one sentence telling the reader what they’d need for a specific answer.</li>
          <li>Check every claim against the checklist below, and cut anything you can’t stand behind.</li>
          <li>Run the reader test with three people before you publish.</li>
        </ol>
      </Exercise>

      <h2 id="more-questions" className="post-h2">Two questions owners ask</h2>
      <h3>How do I answer a pricing question when every project is different?</h3>
      <p>
        <strong>Name the main cost drivers first, then explain what a reliable estimate needs.</strong> That’s exactly what the
        rewrite above does. You don’t have to publish prices to give a useful answer. If you do publish ranges, date them
        and say what they include.
      </p>
      <h3>Will a short answer or schema markup guarantee a featured snippet?</h3>
      <p>
        <strong>No.</strong> Clear writing makes your page a better candidate, and structured data can make it eligible for
        some features, but Google decides what appears. Anyone who guarantees a featured snippet or an AI Overview mention is
        promising something they don’t control.
      </p>

      <h2 id="editing-checklist" className="post-h2">Answer editing checklist</h2>
      <p>Work through it one answer at a time. A printable PDF is in the downloads below.</p>
      <Checklist id="aeo" groups={editing} />
      <Note title="Keep a record">
        <p>Save the before and after text, the date you published the change and the matching Search Console periods together, so you can compare them later.</p>
      </Note>
      <p className="post-next">
        <strong>Start here:</strong> rewrite the answer to your most-asked customer question using the checklist, and ask
        three customers to explain it back before you publish.
      </p>
    </>
  );
}
