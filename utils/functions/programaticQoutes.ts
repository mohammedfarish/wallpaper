import axios from "axios";
import { chanceObj } from "./chance";

export default async function programaticQoutes() {
  type Quote = {
    _id: {
      $oid: string;
    };
    text: string;
    author: string;
  };

  const quotes = await axios
    .get("https://raw.githubusercontent.com/mudroljub/programming-quotes-api/refs/heads/master/data/quotes.json")
    .then((res) => {
      return res.data as Quote[];
    })
    .catch((err) => {
      return [] as Quote[];
    });

  return chanceObj.pickone(quotes).text;
}
