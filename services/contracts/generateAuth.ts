import {proton_wrap} from "@/interfaces/proton_wrap";
import {LinkSession} from "proton-react-native-sdk";

export function generateAuth(session: LinkSession) {
  try {
    const generateAuthData = {
      protonAccount: session.auth.actor.toString(),
      time: new Date().toISOString().slice(0, -1),
    };

    const generateAuthAction = proton_wrap.generateauth(
      [{actor: session.auth.actor.toString(), permission: "active"}],
      generateAuthData
    );
    console.log("generateAuth action", generateAuthAction);
    return session.transact(
      {actions: [generateAuthAction]},
      {broadcast: false}
    );
  } catch (error) {
    console.log("error", error);
  }
}
