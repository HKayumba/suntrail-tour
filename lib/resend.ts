import { Resend } from "resend";

let client: Resend | null = null;

// Create the Resend client on first use rather than at import time, so
// `next build` can load the API routes without RESEND_API_KEY being set.
export function getResend(): Resend {
  if (!client) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("Missing environment variable: RESEND_API_KEY");
    }
    client = new Resend(apiKey);
  }
  return client;
}
