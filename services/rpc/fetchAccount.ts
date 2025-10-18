import {Tables} from "@/interfaces/futureshit";
import {JsonRpc} from "@proton/js";

export async function fetchAccount(
  actorName?: string
): Promise<Tables<"AccountsTable"> | null> {
  if (!actorName) return null;
  const rpc = new JsonRpc(["https://testnet.rockerone.io"]);
  const query = await rpc.get_table_rows({
    json: true,
    code: "futureshit",
    scope: "futureshit",
    table: "accounts",
    lower_bound: actorName,
    upper_bound: actorName,
  });
  if (query.rows.length > 0) {
    return query.rows[0] as Tables<"AccountsTable">;
  }
  return null;
}
