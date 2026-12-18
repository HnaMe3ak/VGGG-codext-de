import ListRow, { type ListRowData } from "../components/list-row";
import { ListRow_cids } from "../_cids";
import { ListRow_styles } from "../_styles";
const ListRow_data: ListRowData[] = [
    { kind: "link", href: "/ai-visibility-tracking/chatgpt", label: "Ch", label2: "ChatGPT", label3: " by OpenAI" },
    { kind: "link", href: "/ai-visibility-tracking/chatgpt", label: "CA", label2: "ChatGPT App", label3: " by OpenAI" },
    { kind: "link", href: "/ai-visibility-tracking/perplexity", label: "Pe", label2: "Perplexity", label3: " by Perplexity" },
    { kind: "link", href: "/ai-visibility-tracking/google-ai-overviews", label: "AO", label2: "Google AI Overviews", label3: " by Google" },
    { kind: "link", href: "/ai-visibility-tracking/google-ai-mode", label: "AM", label2: "Google AI Mode", label3: " by Google" },
    { kind: "link", href: "/ai-visibility-tracking/gemini", label: "Ge", label2: "Gemini", label3: " by Google" },
    { kind: "link", href: "/ai-visibility-tracking/claude", label: "Cl", label2: "Claude", label3: " by Anthropic" },
    { kind: "link", href: "/ai-visibility-tracking/microsoft-copilot", label: "Co", label2: "Microsoft Copilot", label3: " by Microsoft" },
    { kind: "link", href: "/ai-visibility-tracking/grok", label: "Gr", label2: "Grok", label3: " by xAI" },
    { href: "/ai-visibility-tracking/mistral", label: "Mi", label2: "Mistral", label3: " by Mistral AI" },
    { href: "/ai-visibility-tracking/deepseek", label: "De", label2: "DeepSeek", label3: " by DeepSeek" },
    { href: "/ai-visibility-tracking/meta-ai", label: "MA", label2: "Meta AI", label3: " by Meta" },
    { href: "/ai-visibility-tracking/qwen", label: "Qw", label2: "Qwen", label3: " by Alibaba Cloud" },
    { href: "/ai-visibility-tracking/kimi", label: "Ki", label2: "Kimi", label3: " by Moonshot AI" },
    { href: "/ai-visibility-tracking/sabia", label: "Sa", label2: "Sabiá", label3: " by Maritaca AI" }
];
/** Tracks The Answer section. */
export default function TracksTheAnswerSection({ listRowData = ListRow_data } = {}) {
  return (
    <section className="border-t border-solid border-t-border border-b border-b-border block py-16 bg-surface-7 max-md:py-14" data-cid="n185" aria-labelledby="engines-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n186">
        <div className="block mx-auto text-center [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-w-2xl" data-cid="n187">
          <h2 className="block text-xl font-semibold leading-7 tracking-[-0.5px] max-md:text-[1.125rem] max-md:tracking-[-0.45px]" data-cid="n188" data-component="heading" id="engines-title">
            Tracks the answer engines your customers actually use
          </h2>
          <p className="block mt-2 text-muted-foreground max-md:text-sm max-md:leading-5" data-cid="n189">
            Run your prompts on a schedule across 16 AI engines and 143 markets — and see every answer.
          </p>
        </div>
      </div>
      <div className="h-10.5 block mt-9 overflow-hidden" style={{ maskImage: "linear-gradient(90deg, var(--clr-2), var(--clr-7) 8%, var(--clr-7) 92%, var(--clr-2))" }} data-cid="n190">
        <div className="w-1114.5 h-10.5 flex [animation-name:mk-marquee] [animation-duration:50s] [animation-timing-function:linear] [animation-iteration-count:infinite]" data-cid="n191">
          <ul className="w-[139.3125rem] h-10.5 flex pr-3 shrink-0 gap-3 [list-style-type:none] list-outside" data-cid="n192">
            {listRowData.map((d, i) => <ListRow key={i} d={d} cids={ListRow_cids[i]} styles={ListRow_styles[i]} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
