import {ResolvedTransaction} from "@proton/link";
export type IdentityProofParams = {
  signer: {
    actor: string;
    permission: string;
    public_key: string;
  };
  transaction: ResolvedTransaction;
  signatures: string[]; //Todo: fix this type
};
