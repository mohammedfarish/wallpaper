import { chanceObj } from "@/utils/functions/chance";
import advice from "@/utils/functions/advice";
import programaticQoutes from "@/utils/functions/programaticQoutes";
import quotable from "@/utils/functions/quotable";
import zenQuotes from "@/utils/functions/zenQuotes";
import stoicQuotes from "@/utils/functions/stoicQuotes";

export type QuoteType = "advice" | "programatic" | "quotable" | "zenquotes" | "stoic";

const FETCHERS: Record<QuoteType, () => Promise<string>> = {
  advice,
  programatic: programaticQoutes,
  quotable,
  zenquotes: zenQuotes,
  stoic: stoicQuotes,
};

const LABELS: Record<QuoteType, string> = {
  advice: "Advice",
  programatic: "Programming",
  quotable: "Quote",
  zenquotes: "Zen",
  stoic: "Stoic",
};

export async function fetchQuote(type: QuoteType): Promise<string> {
  return FETCHERS[type]();
}

export function getQuoteLabel(type: QuoteType): string {
  return LABELS[type];
}

const QUOTE_TYPES: QuoteType[] = ["advice", "programatic", "quotable", "zenquotes", "stoic"];

export function getRandomQuoteType(): QuoteType {
  return chanceObj.pickone(QUOTE_TYPES);
}

export function isValidQuoteType(value: string): value is QuoteType {
  return value in FETCHERS;
}
