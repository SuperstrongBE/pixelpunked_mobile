import {JsonRpc} from "@proton/js";

export async function fetchPosts() {
  const rpc = new JsonRpc(["https://testnet.rockerone.io"]);
  const query = await rpc.get_table_rows({
    json: true,
    code: "futureshit",
    scope: "futureshit",
    table: "posts",
    limit: 100,
    reverse: true,
  });

  if (query.rows.length > 0) {
    return query.rows;
  }
  return null;
}
