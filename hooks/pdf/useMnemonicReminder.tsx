import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import {Platform} from "react-native";
export const useMnemonicReminder = () => {
  async function generateReminder(actorName: string, mnemonic: string) {
    {
      const filename = `${actorName}.txt`;
      const subdir = "mnemonic";
      const contents = `Actor name: ${actorName}\n\nMnemonic: ${mnemonic}\n\nMake sure to store this file in a safe place.`;
      const baseDir = FileSystem.documentDirectory; // app-private, persistent

      if (!baseDir)
        throw new Error("documentDirectory not available on this platform");

      const dir = `${baseDir}${subdir}/`;
      // ensure the directory exists
      await FileSystem.makeDirectoryAsync(dir, {intermediates: true});
      const fileUri = `${dir}${filename}`;
      await FileSystem.writeAsStringAsync(fileUri, contents, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      if (Platform.OS === "ios") {
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(fileUri, {
            mimeType: "text/plain",
            dialogTitle: "Save account mnemonic",
          });
        } else {
          throw new Error("Sharing is not available");
        }
      } else {
        return fileUri;
      }
    }
  }

  return {generateReminder};
};
