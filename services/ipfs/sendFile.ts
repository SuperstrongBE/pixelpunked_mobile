export async function sendFileToIpfs(uri: string) {
  const fileName = uri.split("/").pop() || "photo.jpg";
  const fileType = "image/jpeg";

  const formData = new FormData();
  formData.append("file", {
    uri: uri,
    name: fileName,
    type: fileType,
  } as any); // RN FormData file object

  try {
    const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        pinata_api_key: "31f68272cd3fc7ba43a8",
        pinata_secret_api_key:
          "e768884ae9887927d134df93a06476f73acb8f61a935627d7a85718de667844a",
      },
      body: formData,
    });

    const json = await res.json();
    return json.IpfsHash;
  } catch (err) {
    console.error("❌ Upload failed:", err);
    return null;
  }
}
