import axios from "axios";

export default async function quotable(): Promise<string> {
  const res = await axios.get<{ content: string }>("https://api.quotable.io/random").catch(() => null);
  return res?.data?.content ?? "The only way to do great work is to love what you do.";
}
