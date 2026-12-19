import PriceLedger from "@/components/ui/PriceLedger/PriceLedger";
import PullQuote from "@/components/resources/PullQuote";
import DraftNote from "@/components/ui/Draft/DraftNote";

// A1 draft (from the approved design). Final writing and a factual review
// happen before publication; the article stays a draft until then.
export default function SmallBusinessWebsiteCost() {
  return (
    <>
      <DraftNote label="Draft">
        Draft text showing the article layout. Final writing and a factual review come before publication.
      </DraftNote>

      <p data-lede>
        If you’ve asked around about website prices, you’ve probably heard numbers from almost nothing to tens of
        thousands of dollars. Both can be honest answers. The difference is what’s included.
      </p>

      <h2 id="the-short-answer">The short answer</h2>
      <p>
        These are Goodform’s starting prices for custom website design. Every project gets its own fixed-price proposal,
        based on what the business actually needs.
      </p>
      <PriceLedger compact />

      <h2 id="what-affects-the-price">What affects the price</h2>
      <ul>
        <li>
          <b>How many pages and layouts</b> you need, and how much content they hold.
        </li>
        <li>
          <b>Features</b> such as booking, galleries, content you can update yourself or a second language.
        </li>
        <li>
          <b>Content help</b>, if writing or organizing it is part of the job.
        </li>
        <li>
          <b>Integrations</b> with tools you already use, like calendars or membership software.
        </li>
      </ul>

      <PullQuote>A good price isn’t the lowest number. It’s the one where you know exactly what you’re getting.</PullQuote>

      <h2 id="what-a-proposal-should-include">What a proposal should include</h2>
      <p>
        A clear scope, a fixed price, a timeline, what’s not included and how extra work is handled. If any of those are
        missing, ask.
      </p>

      <h2 id="costs-after-launch">Costs after launch</h2>
      <p>
        Plan for domain registration, hosting and any third-party software you use. You can keep your existing tools
        rather than paying to replace them. For sites we build or redesign, reasonable minor updates and website reporting
        are included; larger changes and optional maintenance plans are quoted separately.
      </p>

      <h2 id="questions-to-ask">Questions to ask</h2>
      <ul>
        <li>Who owns the code and design when the project is finished?</li>
        <li>Is technical SEO included?</li>
        <li>What happens if I need changes later?</li>
      </ul>
    </>
  );
}
