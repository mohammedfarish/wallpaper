import axios from "axios";

export default async function zenQuotes(): Promise<string> {
  const res = await axios.get<Array<{ q: string }>>("https://zenquotes.io/api/random").catch(() => null);
  const quote = res?.data?.[0]?.q;
  return quote ?? "You have the potential for greatness.";
}
