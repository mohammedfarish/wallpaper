import axios from "axios";

export default async function advice() {
  const text = await axios
    .get("https://api.adviceslip.com/advice")
    .then((res) => {
      return res.data.slip.advice;
    })
    .catch((err) => {
      return err.message;
    });

  return text;
}
