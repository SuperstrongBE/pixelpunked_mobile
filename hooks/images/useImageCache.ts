import * as FileSystem from "expo-file-system";
export function useImageCache() {
  async function downloadImageToCache(url: string) {
    const guessedName = url.split("?")[0].split("/").pop() || "image.jpg";
    const dest = FileSystem.cacheDirectory + guessedName; // sandbox app
    const {uri, status} = await FileSystem.downloadAsync(url, dest);
    if (status !== 200) throw new Error("Download failed");
    return {uri, name: guessedName, type: guessMime(guessedName)};
  }

  function guessMime(name: string) {
    const ext = name.split(".").pop()?.toLowerCase();
    if (ext === "png") return "image/png";
    if (ext === "webp") return "image/webp";
    if (ext === "heic" || ext === "heif") return "image/heic";
    return "image/jpeg";
  }

  return {
    downloadImageToCache,
  };
}
