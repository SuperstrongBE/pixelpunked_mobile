export const createAccount = async ({
  actorName,
  publicKey,
}: {
  actorName: string;
  publicKey: string;
}) => {
  const response = await fetch(
    `${process.env.EXPO_PUBLIC_API_URL}/api/account/create`,
    {
      method: "POST",
      body: JSON.stringify({actor: actorName, publicKey}),
    }
  ).catch(error => {
    console.log(error);
    return null;
  });
  if (!response) return null;
  return response?.json();
};
