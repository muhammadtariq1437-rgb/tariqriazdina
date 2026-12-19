import Link from "next/link";
import { Answer, Q, Table, Exercise, Illustrative, Note, PostLink } from "@/components/BlogParts";

export default function Body() {
  return (
    <>
      <p className="post-lead">
        More and more buyers skip the list of blue links and ask ChatGPT, Gemini, Perplexity or Google’s AI Overviews
        directly. The answer they get often names a few businesses and links to a handful of sources. Generative engine
        optimization (GEO) is about making sure your pages are among the ones those tools can find, trust and link to. This
        guide explains how that works in plain terms, and gives you a simple way to check where you stand.
      </p>

      <Q id="what-is-geo">What GEO means, and how it relates to SEO</Q>
      <Answer>GEO is the work of making your pages easy for AI search tools to find, use and cite. It builds on SEO rather than replacing it.</Answer>
      <p>
        The term comes from a{" "}
        2023 research paper by Aggarwal and colleagues, presented at the KDD conference in 2024.
        The researchers tested ways of rewriting content and found the results varied a lot depending on the subject. That’s
        worth remembering whenever someone sells you a GEO “formula.”
      </p>
      <p>
        Google’s position is that, for its own products, this is still SEO. Its{" "}
        guidance on generative AI features in Search says AI Overviews and AI Mode are built on the
        same ranking and quality systems as regular search. So the foundations don’t change: crawlable pages, useful content
        and a site people trust. What GEO adds is a new habit. Besides checking where you rank, you also check what AI tools
        say about you and which pages they link to.
      </p>

      <Q id="discovery-retrieval-citation">How AI tools find, use and cite pages</Q>
      <Answer>First a tool has to be able to reach your page. Then it has to pick your page for the question. Only then can it cite you.</Answer>
      <p>
        It helps to think of this as three separate gates. A page can fall out at any of them, and each one needs a
        different fix.
      </p>

      <h3>1. Discovery: can the tool reach your page?</h3>
      <p>
        Each AI search tool uses its own crawler, and your robots.txt file decides whether it’s allowed in. Block it, and
        you’re out of that tool’s answers before anything else matters.
      </p>
      <ul>
        <li>
          <strong>Google:</strong> AI Overviews and AI Mode draw on pages that are indexed and allowed to show a snippet in
          regular Search. If you’re in Google’s index, you’re eligible. That doesn’t guarantee you’ll appear.
        </li>
        <li>
          <strong>ChatGPT:</strong> OpenAI’s search crawler is called OAI-SearchBot. Per{" "}
          OpenAI’s crawler documentation, sites that block it won’t be shown in ChatGPT search
          answers. GPTBot, which gathers training data, is a separate setting, so you can block one and allow the other.
        </li>
        <li>
          <strong>Perplexity:</strong> PerplexityBot finds and links pages for Perplexity’s answers. According to{" "}
          Perplexity’s crawler page, it isn’t used to train AI models.
        </li>
      </ul>
      <p>
        Open yoursite.com/robots.txt and look for those names. A security plugin or an old rule can block a crawler nobody
        meant to block. Also check that your important content is in the page itself as text,
        not locked inside images, PDFs or tabs that only load when clicked. Crawler access is one of the checks in an{" "}
        <Link href="/services/seo-audit">SEO and AI visibility audit</Link>.
      </p>

      <h3>2. Retrieval: does the tool pick your page?</h3>
      <p>
        When someone asks a question, the tool runs its own web searches and reads some of the results before writing an
        answer. Google describes doing something extra here: it runs several related searches alongside the one you typed,
        a technique it calls query fan-out. A question like “best family dentist in Riverside” might also trigger searches
        for Saturday hours, insurance plans or emergency appointments. So a page that answers one of those side questions
        well can get used even if it doesn’t rank for the main one.
      </p>

      <h3>3. Citation: does the answer link to you?</h3>
      <p>
        A citation is a link shown with the answer. Perplexity numbers its sources in the text. ChatGPT shows citations on
        answers that used web search, with a full list behind a sources button. Gemini shows sources on some answers but not
        all. OpenAI itself warns that citations can be incomplete or wrong, which is why the test below checks each one.
      </p>

      <Q id="easy-to-verify">What makes your content easy to cite</Q>
      <Answer>Specific, checkable claims, each under a clear heading, with the evidence close by.</Answer>
      <p>
        When an AI tool links to your page, it’s pointing readers at your page as proof. If the claim it links to is vague,
        buried or out of date, the reader can’t confirm it. The habits that fix this are good writing habits anyway:
      </p>
      <ul>
        <li><strong>Be specific.</strong> “Open Monday to Saturday, 8 a.m. to 6 p.m.” can be checked. “Flexible hours” can’t.</li>
        <li><strong>Use real numbers, dates and places.</strong> “Serving Contra Costa County since 1998” beats “decades of experience.”</li>
        <li><strong>Put the proof next to the claim.</strong> If you mention a license, a certification or a standard, name it in the same paragraph.</li>
        <li><strong>Make headings match the question.</strong> Someone who lands halfway down the page should know they’re in the right place.</li>
        <li><strong>Keep it current.</strong> An old price or a discontinued service on your site can end up repeated in an AI answer.</li>
      </ul>
      <p>
        The writing side of this has its own guide. See{" "}
        <PostLink slug="answer-engine-optimization">answer engine optimization (AEO)</PostLink> for a worked rewrite of a
        vague answer, with every edit explained.
      </p>

      <Q id="three-tools">Check one question across three AI tools</Q>
      <Answer>Ask ChatGPT, Gemini and Perplexity the same customer question, write down the settings, and check every link they cite.</Answer>
      <p>
        You don’t need special software to see where you stand. You need one good question, a spreadsheet and about an
        hour. The worksheet in the downloads below has every column ready.
      </p>
      <h3>Set up</h3>
      <ol>
        <li>Write one question a real customer would ask, in their words. Leave out your business name unless you’re testing name searches.</li>
        <li>Decide where you’re testing from and whether you’re signed in. Both can change the answer.</li>
        <li>Turn on web search in each tool if it’s optional, and note the model or mode the tool shows.</li>
      </ol>
      <h3>Run it</h3>
      <ol>
        <li>Start a fresh chat in each tool so earlier conversations don’t influence the answer.</li>
        <li>Paste the question exactly, with no follow-up.</li>
        <li>Save the full answer, with the date and time.</li>
        <li>Open the sources and record every cited link, one row per link.</li>
        <li>For each link, find the sentence it’s attached to, open the page and mark whether it actually supports that sentence: yes, partly, no or couldn’t open.</li>
        <li>Separately, list every business the answer names, linked or not.</li>
        <li>Repeat three times per tool, each in a new chat. Answers vary from run to run, so write “cited in 1 of 3 runs,” not just “cited.”</li>
      </ol>
      <Table
        caption="Why each worksheet column matters"
        head={["Column", "Why it matters"]}
        rows={[
          ["Date, time and tool settings", "Answers change over time and between modes. Without these, you can’t compare runs."],
          ["Exact question", "Change one word and it’s a different test."],
          ["Businesses mentioned", "A tool can name you without linking to your site."],
          ["Cited link", "Shows whose page the tool relied on. Sometimes it’s a directory, not you."],
          ["Supports the claim?", "The real quality check. A citation that doesn’t back up the sentence is a weak one."],
        ]}
      />
      <p>
        To see what ongoing GEO work covers beyond this test, see the{" "}
        <Link href="/services/geo">GEO services page</Link>.
      </p>

      <Exercise title="Run the test on one question">
        <p>
          Pick the question your customers most often ask before they buy. Run it three times each in ChatGPT, Gemini and
          Perplexity, using the steps above. Then count how many of the cited links actually support what the answer says.
          That number tells you more than whether your name came up.
        </p>
      </Exercise>

      <Q id="what-results-show">What the results tell you, and what they don’t</Q>
      <Answer>They show what each tool said on a given day. They can’t tell you why, or what the next person will see.</Answer>
      <ul>
        <li><strong>They show</strong> whether you were named, which websites were cited and whether those pages back up the answer.</li>
        <li><strong>They point to</strong> things worth fixing: a claim about you supported only by an outdated directory listing, or a wrong detail on your own site.</li>
        <li><strong>They don’t show</strong> how a tool chose its sources. None of the platforms publish that, and guessing usually leads to wasted work.</li>
        <li><strong>They don’t predict</strong> what someone else will see. Answers shift between runs, accounts and locations.</li>
      </ul>
      <p>
        Repeat the same test monthly with the same settings, and only compare runs that match. Over a few months, patterns
        become much easier to see.
      </p>

      <h2 id="more-questions" className="post-h2">Two questions owners ask</h2>
      <h3>If an AI assistant names my business, did it cite my website?</h3>
      <p>
        <strong>Not necessarily. A mention names you. A citation links to a source, and that source may be someone else’s
        site.</strong> Track the two separately.
      </p>
      <Illustrative />
      <Note title="Example: named, but not cited">
        <p>
          Someone asks, “Which family dentists near Riverside Park offer Saturday appointments?” The answer names Oak Street
          Dental and says it opens on Saturdays. The only citation is a directory listing for the practice.
        </p>
        <ul>
          <li><strong>Mentioned?</strong> Yes.</li>
          <li><strong>Its own site cited?</strong> No. The link goes to the directory.</li>
          <li><strong>Does the source back up the claim?</strong> Partly. The directory confirms the practice exists, but doesn’t list Saturday hours.</li>
          <li><strong>The fix:</strong> publish Saturday hours as text on the practice’s own site, and keep its Google Business Profile hours current.</li>
        </ul>
      </Note>
      <h3>Why do two assistants cite different pages for the same question?</h3>
      <p>
        <strong>Because each one runs its own search with its own crawler and index.</strong> Before you compare, make sure
        the question, date and settings match. Treat the difference as something you observed, not as proof of how either
        tool ranks pages.
      </p>
      <p>
        Local businesses should also keep their Google Business Profile in good shape, since it’s one of the most visible public
        sources for your hours, address and reviews. The{" "}
        <PostLink slug="google-business-profile-optimization-checklist">Google Business Profile checklist</PostLink> covers
        that step by step.
      </p>

      <h2 id="worksheet" className="post-h2">Citation worksheet</h2>
      <p>
        Copy these columns into a spreadsheet, or download the CSV or PDF below. Add one row per citation, so an answer with
        four sources gets four rows.
      </p>
      <Table
        caption="Citation worksheet (one row per citation)"
        head={["Run", "Date and time", "Tool and mode", "Exact question", "Businesses mentioned", "Cited URL", "Claim it supports", "Supports it?"]}
        rows={[["1", "", "", "", "", "", "", ""], ["2", "", "", "", "", "", "", ""], ["3", "", "", "", "", "", "", ""]]}
      />
      <p className="post-next">
        <strong>Start here:</strong> pick one customer question and run it once in each tool today. Then run it again next
        month with the same settings.
      </p>
    </>
  );
}
