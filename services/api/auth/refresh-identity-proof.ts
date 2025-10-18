import {IdentityProofParams} from "@/interfaces/auth";

export const refreshIdentityProof = async (params: IdentityProofParams) => {
  console.log("call", `${process.env.EXPO_PUBLIC_API_URL}/api/auth`);
  return await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/auth`, {
    method: "POST",
    body: JSON.stringify(params),
  });
};
