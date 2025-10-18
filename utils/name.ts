import {z} from "zod";

export function generateRandomName(length: number) {
  const characters = "abcdefghijklmnopqrstuvwxyz12345";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export async function nameExists(name: string): Promise<boolean> {
  return await fetch("https://testnet.rockerone.io/v1/chain/get_account", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({account_name: name}),
  })
    .then(r => (r.ok ? r.json() : null))
    .then(j => Boolean(j?.account_name))
    .catch(() => false);
}

// Allowed: a–z, 1–5, '.' ; length 1–12
// No leading '.', no trailing '.', no consecutive '..'

export const NameSchema = z
  .string()
  .regex(/.{4,12}$/, "length")
  .refine(name => /^[a-z]/.test(name), {
    message: "start",
  })
  .refine(name => /^[a-z1-5.]+$/.test(name), {
    message: "contains",
  })
  .superRefine(async (name, ctx) => {
    const exists = await nameExists(name);
    if (exists) {
      ctx.addIssue({
        code: "custom",
        message: "exists",
      });
    }
  });
