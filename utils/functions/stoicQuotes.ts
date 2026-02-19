import axios from "axios";

export default async function stoicQuotes(): Promise<string> {
  const res = await axios.get<{ data: { quote: string } }>("https://stoic.tekloon.net/stoic-quote").catch(() => null);
  return res?.data?.data?.quote ?? "Waste no more time arguing what a good man should be. Be one.";
}
