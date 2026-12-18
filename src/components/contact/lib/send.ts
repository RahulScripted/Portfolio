import { WEB3FORMS_KEY } from "@/lib/site";
export type Enquiry = { name: string; email: string; message: string };
export async function sendEnquiry({ name, email, message }: Enquiry, fetcher: typeof fetch = fetch): Promise<boolean> {
  const fd = new FormData();
  fd.append("access_key", WEB3FORMS_KEY);
  fd.append("name", name.trim());
  fd.append("email", email.trim());
  fd.append("subject", `Portfolio message from ${name.trim()}`);
  fd.append("message", message.trim());
  try {
    const res = await fetcher("https://api.web3forms.com/submit", { method: "POST", body: fd });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
