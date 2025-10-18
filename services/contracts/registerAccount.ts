import {atomicassets} from "@/interfaces/atomicassets";
import {futureshit} from "@/interfaces/futureshit";
import {generateRandomName} from "@/utils/name";
import {TransactResult} from "@proton/link";
import {LinkSession} from "proton-react-native-sdk";

export async function registerAccount(session?: LinkSession | null) {
  console.log("registerAccount", session);
  if (!session) return;
  const collectionName = generateRandomName(12);

  const createCollectionData = {
    authorized_creator: session.auth.actor.toString(),
    collection_name: collectionName,
    allow_notify: true,
    author: session.auth.actor.toString(),
    authorized_accounts: ["futureshit", session.auth.actor.toString()],
    notify_accounts: ["futureshit", session.auth.actor.toString()],
    market_fee: 0.1,
    data: [],
  };

  const createCollectionAction = atomicassets.createcol(
    [{actor: session.auth.actor.toString(), permission: "active"}],
    createCollectionData
  );

  const createSchemaData = {
    authorized_creator: session.auth.actor.toString(),
    collection_name: collectionName,
    schema_name: collectionName,
    schema_format: [
      {name: "description", type: "string"},
      {name: "image", type: "string"},
      {name: "img", type: "string"},
      {name: "minter", type: "string"},
      {name: "name", type: "string"},
      {name: "url", type: "string"},
    ],
  };

  const createSchemaAction = atomicassets.createschema(
    [{actor: session.auth.actor.toString(), permission: "active"}],
    createSchemaData
  );

  const createAccountData = {
    account: session.auth.actor.toString(),
    collectionName,
  };

  const createAccountAction = futureshit.acc_crt(
    [{actor: session.auth.actor.toString(), permission: "active"}],
    createAccountData
  );
  console.log(
    "createAccountData",
    JSON.stringify(
      [createSchemaAction, createCollectionAction, createAccountAction],
      null,
      2
    )
  );
  try {
    const tx = await session.transact(
      {
        actions: [
          createCollectionAction,
          createSchemaAction,
          createAccountAction,
        ],
      },
      {broadcast: true}
    );
    return tx;
  } catch (error) {
    console.log("error", error);
  }

  return null;
}

export function getProofDataFromTransaction(result: TransactResult) {
  return result.resolvedTransaction.actions.find(
    action =>
      action.name.toString() === "acc_crt" &&
      action.account.toString() === "futureshit"
  );
}
