"use server";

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

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return "error";
  if (key.startsWith("sb_publishable_")) {
    console.error(
      "SUPABASE_SECRET_KEY needs a server secret key, not a publishable key.",
    );
    return "error";
  }

  try {
    const endpoint = new URL("/rest/v1/contact_messages", url);
    if (endpoint.protocol !== "https:") {
      console.error("SUPABASE_URL must use HTTPS.");
      return "error";
    }
    const response = await fetch(endpoint, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        apikey: key,
        ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        email: email.trim(),
        name: name.trim() || null,
        message: message.trim() || null,
      }),
    });
    if (response.status === 201) return "saved";
    console.error("Contact insert failed", response.status);
  } catch {
    console.error("Contact database unavailable");
  }
  return "error";
}
