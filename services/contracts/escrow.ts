import {eosio_token} from "@/interfaces/eosio_token";
import {toPrecision} from "@/utils/price";
import {LinkSession} from "proton-react-native-sdk";

export function escrow(session: LinkSession, amount: string) {
  try {
    const transferData = {
      from: session.auth.actor.toString(),
      to: "futureshit",
      quantity: `${toPrecision(parseFloat(amount), 4)} XPR`,
      memo: "",
    };

    const escrowAction = eosio_token.transfer(
      [{actor: session.auth.actor.toString(), permission: "active"}],
      transferData
    );
    console.log("escrow action", escrowAction);
    return session.transact({actions: [escrowAction]}, {broadcast: true});
  } catch (error) {
    console.log("error", error);
  }
}
