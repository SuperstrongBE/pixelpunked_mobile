import {futureshit} from "@/interfaces/futureshit";
import {toPrecision} from "@/utils/price";
import {LinkSession} from "proton-react-native-sdk";

export function newPost(
  session: LinkSession,
  image: string,
  title: string,
  description: string,
  collectionName: string,
  mintPrice: string
) {
  try {
    const createPostData = {
      account: session.auth.actor.toString(),
      image,
      title,
      description,
      mintPrice: `${toPrecision(parseFloat(mintPrice), 4)} XPR`,
    };

    const createPostAction = futureshit.post_add(
      [{actor: session.auth.actor.toString(), permission: "active"}],
      createPostData
    );
    console.log("createPostAction", createPostAction);
    return session.transact({actions: [createPostAction]}, {broadcast: true});
  } catch (error) {
    console.log("error", error);
  }
}
