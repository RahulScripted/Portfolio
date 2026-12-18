import type { Contact } from "@/types/content";
export const ORIGIN = "https://rahul-goswami-1002.vercel.app";
export const NAME = "Rahul Goswami";
export const ROLE = "Frontend Engineer";
export const CITY = "Mumbai";
export const contact: Contact = {
  email: "goswami.rahul1002@gmail.com",
  github: "https://github.com/RahulScripted",
  linkedin: "https://www.linkedin.com/in/rahul-goswami-ba2b51232/",
  location: "Mumbai, India",
  timezone: "IST (UTC +5:30)",
  availability: "Open to full-time roles",
};
// Web3Forms access keys are public by design; the env var lets you rotate it without a code change.
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "2bfd616f-a72b-43ee-aa32-ff8f1b5f2f2f";
export const pad = (n: number) => String(n).padStart(2, "0");
