import Link from "next/link";
import { Answer, Q, Src, Table, Exercise, Illustrative, Note, PostLink } from "@/components/BlogParts";

export default function Body() {
  return (
    <>
      <p className="post-lead">
        Generative engine optimization (GEO) is the work of making your pages easy for AI search tools to find, use and
        link to when they answer a question. Those tools include ChatGPT search, Gemini, Perplexity and Google’s AI
        Overviews. This guide explains the three steps where a page can drop out: discovery, retrieval and citation.
        It then gives you a method for checking one question across three tools and recording what you see, without
        guessing at how any of them rank sources privately.
      </p>

      <Q id="what-is-geo">What does GEO mean, and how does it relate to SEO?</Q>
      <Answer>GEO means making pages that AI search tools can find, use and cite. For Google, it is still SEO.</Answer>
      <p>
        The term comes from a 2023 research paper, “GEO: Generative Engine Optimization,” which was accepted to the KDD
        2024 conference. Its authors note that content creators have “little to no control over when and how their
        content is displayed” in AI answers. They also found that the effect of the techniques they tested varied by
        subject area. <Src id="geo-paper" />
      </p>
      <p>
        Google’s own guidance is blunt about its search products: “From Google Search’s perspective, optimizing for
        generative AI search is optimizing for the search experience, and thus still SEO.” It also says AI Overviews and AI
        Mode “are rooted in our core Search ranking and quality systems.” <Src id="gs-ai" /> In practice, GEO adds a
        measurement habit to SEO: checking what AI tools say and which pages they link to, not only where a page ranks.
      </p>

      <Q id="discovery-retrieval-citation">How do discovery, retrieval and citation differ?</Q>
      <Answer>Discovery means a tool can reach your page. Retrieval means it uses the page. Citation means it links to it.</Answer>

      <h3>Discovery: can the tool’s crawler reach the page?</h3>
      <p>Each platform uses its own crawler for search, and blocking it can keep you out of that tool’s answers:</p>
      <ul>
        <li>
          <strong>Google:</strong> a page must be indexed and eligible to show in Search with a snippet to appear in AI
          Overviews or AI Mode, and the site must be included in Search generative AI features in Search Console.
          Meeting the requirements doesn’t guarantee it will be shown. <Src id="gs-ai" />
        </li>
        <li>
          <strong>ChatGPT:</strong> OpenAI uses OAI-SearchBot for search. Sites that block it “will not be shown in ChatGPT
          search answers,” though they can still appear as navigational links. GPTBot, which collects training data, is a
          separate setting. <Src id="oai-bots" />
        </li>
        <li>
          <strong>Perplexity:</strong> PerplexityBot “is designed to surface and link websites in search results” and is not
          used for training foundation models. <Src id="pplx-bots" />
        </li>
      </ul>
      <p>
        Check your robots.txt file for these names before anything else. Make sure the important text is in the page’s
        HTML, with links written as ordinary <code>&lt;a href&gt;</code> elements that crawlers can follow.{" "}
        <Src id="gs-links" />
      </p>

      <h3>Retrieval: does the tool use your page for this question?</h3>
      <p>
        Retrieval happens when the tool searches the web for the question and reads some of the results. Google describes
        two techniques it uses. Retrieval-augmented generation (RAG), also called grounding, retrieves relevant pages from
        its index and generates the answer from them. Query fan-out runs related searches alongside yours, so a page can be
        retrieved for a sub-question you never typed. <Src id="gs-ai" /> A page that ranks for a related search can
        therefore be used even if it doesn’t rank for the exact question.
      </p>

      <h3>Citation: does the answer link to your page?</h3>
      <p>A citation is a link shown with the answer. Each tool displays them differently:</p>
      <ul>
        <li>ChatGPT: answers that use web search “may include citations,” and you can open “View sources” for the full list. <Src id="oai-search" /></li>
        <li>Gemini: a Sources button appears with some answers, but “not all responses include related links or sources.” <Src id="gemini-sources" /></li>
        <li>Perplexity: answers include “numbered citations linking to the original sources.” <Src id="pplx-how" /></li>
      </ul>
      <p>
        OpenAI also warns that “search results and citations can be incomplete, outdated, or incorrect,” and advises
        opening a cited source to check that it supports the answer. <Src id="oai-search" /> That check is the core of
        the method below.
      </p>

      <Q id="easy-to-verify">What makes a claim easy for a reader to verify?</Q>
      <Answer>Make each claim specific and dated, put it under a clear heading, and name the source in the same paragraph.</Answer>
      <p>
        A tool that cites your page is pointing readers to evidence. If the claim it links to is buried, vague or out of
        date, readers can’t confirm it. These habits help people first, and they also make a citation easy to check:
      </p>
      <ul>
        <li><strong>One claim per sentence.</strong> “Open Monday to Saturday, 8 a.m. to 6 p.m.” is checkable; “flexible hours” is not.</li>
        <li><strong>Numbers with units, dates and places.</strong> “Serving Contra Costa County since 1958” rather than “decades of experience.”</li>
        <li><strong>The source beside the claim.</strong> Name the standard, license or study in the same paragraph, with a link.</li>
        <li><strong>A heading that matches the question.</strong> Readers who land mid-page can see they are in the right place.</li>
        <li><strong>Text, not images.</strong> Prices, hours and service areas should be in the page’s HTML, not only in a picture or PDF.</li>
        <li><strong>Accuracy and dates.</strong> Google advises checking pages for errors and updating them so they are represented accurately when linked in AI responses. <Src id="gs-ai" /></li>
      </ul>
      <p>
        A clear answer and a citation are separate outcomes: one helps the reader, the other depends on the tool. The
        companion guide to <PostLink slug="answer-engine-optimization">writing answers readers can act on (AEO)</PostLink>{" "}
        shows how to rewrite a vague passage, with every edit annotated.
      </p>

      <Q id="three-tools">How can you compare the same question across three AI tools?</Q>
      <Answer>Ask ChatGPT, Gemini and Perplexity the same question on the same day. Record the settings and every cited URL.</Answer>
      <p>
        The test below has not been run for this guide, so there are no results to report. Use the steps and the blank
        worksheet to run it yourself. The settings you record matter as much as the answers, because they let someone
        else repeat the test.
      </p>

      <h3>Before you start</h3>
      <ol>
        <li>Write one question a real customer would ask, in their words. Avoid your business name unless you are testing name searches.</li>
        <li>Decide the location you are testing from, and note whether you are signed in.</li>
        <li>Turn on web search in each tool if it is optional, and write down the model or mode name the tool shows.</li>
      </ol>

      <h3>Run the test</h3>
      <ol>
        <li>Start a new chat in each tool, so earlier messages don’t influence the answer.</li>
        <li>Paste the question exactly, with no follow-up.</li>
        <li>Record the date, time and time zone, and copy the full answer into a document.</li>
        <li>Open the sources list. Record every cited URL in the order shown.</li>
        <li>For each citation, find the sentence in the answer it is attached to. Open the page and mark whether it supports that sentence: yes, partly, no, or couldn’t open.</li>
        <li>Separately, record every business or brand the answer names, whether or not it is linked.</li>
        <li>Repeat the same question three times in each tool, in new chats, to see how much the answers vary.</li>
      </ol>

      <h3>What to record</h3>
      <Table
        caption="Fields in the citation worksheet"
        head={["Field", "Why it matters"]}
        rows={[
          ["Date, time and time zone", "Answers change over time; a result without a date can’t be compared."],
          ["Tool, model or mode, web search on or off", "Different modes can retrieve different sources."],
          ["Signed in or out, location", "Personal history and location can change results."],
          ["Exact question", "A one-word change is a different test."],
          ["Businesses mentioned", "A mention can happen without a link to your site."],
          ["Cited URL and domain", "Shows whose page the tool relied on."],
          ["Claim the citation supports", "Lets you check the link against the exact sentence."],
          ["Supports the claim?", "Yes, partly, no or couldn’t open: the quality check."],
        ]}
      />
      <p>
        If you want a picture of how results can be laid out over time, the{" "}
        <Link href="/services/geo#sample">dated comparison table on the GEO page</Link> shows one format.
      </p>

      <Exercise title="Run the three-tool test on one question">
        <p>
          Download the worksheet below. Choose one question your customers ask before they buy, and run it in ChatGPT,
          Gemini and Perplexity three times each, following the steps above. Count how many cited URLs actually support
          the claim they sit beside. That number tells you more than whether your name appeared.
        </p>
      </Exercise>

      <Q id="what-results-show">What can the results tell you, and what remains uncertain?</Q>
      <Answer>Results show what one tool said on one day. They can’t tell you why, or what the next user will see.</Answer>
      <p>The worksheet gives you observations you can trust, as long as you keep them in proportion:</p>
      <ul>
        <li><strong>It can show</strong> whether your business was named, which domains were cited, and whether the cited pages back up the answer.</li>
        <li><strong>It can suggest</strong> gaps worth fixing: a claim about you supported only by a directory, or an outdated fact on your own page.</li>
        <li><strong>It can’t show</strong> how the tool chose its sources. The platforms don’t publish their ranking systems, and guessing at them leads to wasted work.</li>
        <li><strong>It can’t predict</strong> what another user will see. Answers change between runs, models, locations and accounts.</li>
      </ul>
      <p>
        Run-to-run variation is normal. If a page is cited in one of three runs, record “1 of 3,” not “cited.” Re-run the
        same worksheet monthly with the same settings, and only compare runs whose settings match.
      </p>

      <h2 id="more-questions" className="post-h2">Two questions owners often ask</h2>
      <h3>If an AI assistant names my business, did it cite my website?</h3>
      <p>
        <strong>A mention names you. A citation links to a source, which may be someone else’s website.</strong> Record
        them separately: mentions, cited domains, and whether each citation supports the claim it sits beside.
      </p>
      <Illustrative />
      <Note title="Worked example: a mention without a citation to your site">
        <p>
          Question: “Which family dentists near Riverside Park offer Saturday appointments?” The answer names “Oak Street
          Dental” and says it opens on Saturdays. The only citation is a directory listing for Oak Street Dental.
        </p>
        <ul>
          <li><strong>Mention:</strong> yes. Oak Street Dental is named.</li>
          <li><strong>Citation to its own site:</strong> no. The linked page belongs to the directory.</li>
          <li><strong>Supports the claim?</strong> Partly. The directory confirms the practice exists but doesn’t list Saturday hours.</li>
          <li><strong>What the practice could fix:</strong> publish Saturday hours as text on its own site and keep its Business Profile hours current.</li>
        </ul>
      </Note>

      <h3>Why do two assistants cite different pages for the same question?</h3>
      <p>
        <strong>They can retrieve different sources. Check each citation against the exact claim it supports.</strong>{" "}
        Each tool uses its own crawler and search process (see the discovery section above). Before comparing, make sure
        the question, date and settings match. Record the difference as an observation; don’t treat it as evidence of how
        either tool ranks pages.
      </p>

      <h2 id="worksheet" className="post-h2">Reproducible citation worksheet</h2>
      <p>
        Copy these columns into a spreadsheet, or download the CSV or PDF at the end of this guide. Add one row per citation,
        so an answer with four sources gets four rows.
      </p>
      <Table
        caption="Citation worksheet (one row per citation)"
        head={["Run", "Date and time", "Tool and mode", "Exact question", "Businesses mentioned", "Cited URL", "Claim it supports", "Supports it?"]}
        rows={[["1", "", "", "", "", "", "", ""], ["2", "", "", "", "", "", "", ""], ["3", "", "", "", "", "", "", ""]]}
      />
      <p className="post-next">
        <strong>Next step:</strong> Pick one customer question and run it once in each tool today, filling in every column.
        Then repeat it in a month with the same settings.
      </p>
    </>
  );
}
