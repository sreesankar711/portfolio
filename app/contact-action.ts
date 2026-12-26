"use server";

import { neon } from "@neondatabase/serverless";

export async function saveContact(data: FormData) {
  if (!(data instanceof FormData)) return "invalid";

  const email = data.get("email");
  const name = data.get("name") ?? "";
  const message = data.get("message") ?? "";
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof name !== "string" ||
    name.length > 80 ||
    typeof message !== "string" ||
    message.length > 1500 ||
    data.get("website")
  )
    return "invalid";

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("Missing DATABASE_URL for contact form.");
    return "error";
  }

  try {
    const sql = neon(databaseUrl, {
      fullResults: true,
      fetchOptions: { redirect: "error", signal: AbortSignal.timeout(10_000) },
    });
    const result = await sql`
      INSERT INTO public.contact_messages (name, email, message)
      VALUES (${name.trim() || null}, ${email.trim()}, ${message.trim() || null})
    `;
    return result.rowCount === 1 ? "saved" : "error";
  } catch {
    console.error("Could not save contact message.");
    return "error";
  }
}
