import {View} from "react-native";
import {ActionSheetBaseView} from "./ActionSheetBaseView";
import {ActionSheetItem} from "./PostActionSheet";

export type ImportSource = "gallery" | "documents";

type ImportSourceActionSheetProps = {
  onSelect: (source: ImportSource) => void;
};

export function ImportSourceActionSheet({
  onSelect,
}: ImportSourceActionSheetProps) {
  return (
    <ActionSheetBaseView>
      <View
        style={{
          flexDirection: "column",
          width: "100%",
          padding: 10,
        }}
      >
        <ActionSheetItem
          icon="photo"
          title="From gallery"
          onPress={() => {
            onSelect("gallery");
          }}
        />
        <ActionSheetItem
          icon="document"
          title="From documents"
          onPress={() => {
            onSelect("documents");
          }}
        />
      </View>
    </ActionSheetBaseView>
  );
}
