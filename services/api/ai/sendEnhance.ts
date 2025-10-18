export async function sendEnhance(uri: string, prompt: string, actor: string) {
  const fileName = uri.split("/").pop() || "photo.jpg";
  const fileType = "image/jpeg";
  console.log("sendEnhance", fileName, fileType);
  const formData = new FormData();
  formData.append("file", {
    uri: uri,
    name: fileName,
    type: fileType,
  } as any); // RN FormData file object
  formData.append("prompt", prompt);
  formData.append("actor", actor);
  console.log("formData", formData);

  const res = await fetch("https://futureshit.vercel.app/api/ai/enhance", {
    method: "POST",
    body: formData,
  });
  const json = await res.json();
  if (res.status !== 200) {
    throw new Error(json.error);
  }
  return json;
}

/*
IPFS_API_KEY=6621b16a7baea3dc6bd9
IPFS_API_SECRET=fa611d241ae1ed13a428bb3fb73fb3fe371014abd60daf0d2fff694fe95cdcbe
IPFS_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIyMzE5MjhlMC00MDg3LTQzNWQtOWYxOS02N2UzODQwMWYxZjkiLCJlbWFpbCI6InJlbXlAY29kZW1pbmVyYWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6IjY2MjFiMTZhN2JhZWEzZGM2YmQ5Iiwic2NvcGVkS2V5U2VjcmV0IjoiZmE2MTFkMjQxYWUxZWQxM2E0MjhiYjNmYjczZmIzZmUzNzEwMTRhYmQ2MGRhZjBkMmZmZjY5NGZlOTVjZGNiZSIsImV4cCI6MTc4NjA5Mzc1NH0.4iqNVjGzGHz7GxK3NuGO4-gCozSMdYLpUUxsQmP2yUs
*/
