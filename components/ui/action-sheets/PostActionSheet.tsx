import {IconSymbolName} from "@/constants/Icon";
import {useThemeColor} from "@/hooks/useThemeColor";
import * as DocumentPicker from "expo-document-picker";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {IconSymbol} from "../IconSymbol";

export enum PostActionSheetType {
  IMPORT = "import",
  GENERATE = "generate",
  CAPTURE = "capture",
}

interface PostActionSheetProps {
  onSelect: (type: PostActionSheetType) => void;
}

export function PostActionSheet({onSelect}: PostActionSheetProps) {
  const handleDocumentPicker = async () => {
    const result = await DocumentPicker.getDocumentAsync();
    console.log(result);
    if (result.assets && result.assets.length > 0) {
      console.log(result.assets[0].uri);
    } else {
      console.log("No document selected");
    }
  };

  return (
    <View
      style={{
        flexDirection: "column",
        width: "100%",
        padding: 10,
      }}
    >
      <ActionSheetItem
        icon="camera.viewfinder"
        title="Capture"
        onPress={() => {
          onSelect(PostActionSheetType.CAPTURE);
        }}
      />
      <ActionSheetItem
        icon="sparkles"
        title="Generate"
        onPress={() => {
          onSelect(PostActionSheetType.GENERATE);
        }}
      />
      <ActionSheetItem
        last
        icon="photo"
        title="Import"
        onPress={() => {
          onSelect(PostActionSheetType.IMPORT);
        }}
      />
    </View>
  );
}

export const ActionSheetItem = ({
  icon,
  title,
  onPress,
  last,
}: {
  icon: IconSymbolName;
  title: string;
  onPress: () => void;
  last?: boolean;
}) => {
  const iconColor = useThemeColor({}, "text");
  const separatorColor = useThemeColor({}, "separator");

  const PostActionSheetItemStyles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,

      paddingVertical: 20,
    },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#fff",
    },
    separator: {
      height: 1,
      backgroundColor: separatorColor,
    },
  });

  return (
    <>
      <TouchableOpacity onPress={onPress}>
        <View style={PostActionSheetItemStyles.container}>
          <IconSymbol name={icon} size={30} color="white" />
          <Text style={PostActionSheetItemStyles.title}>{title}</Text>
        </View>
      </TouchableOpacity>
      {!last && <View style={PostActionSheetItemStyles.separator} />}
    </>
  );
};
