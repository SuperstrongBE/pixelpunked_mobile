import {Tables} from "@/interfaces/futureshit";
import {JsonRpc} from "@proton/js";
export async function fetchConfig(): Promise<Tables<"ConfigTable"> | null> {
  const rpc = new JsonRpc(["https://testnet.rockerone.io"]);
  const query = await rpc.get_table_rows({
    json: true,
    code: "futureshit",
    scope: "futureshit",
    table: "config",
    limit: 1,
    reverse: true,
  });

  if (query.rows.length > 0) {
    return query.rows[0];
  }
  return null;
}
