import {View} from "react-native";

export function ActionSheetBaseView({children}: {children: React.ReactNode}) {
  return (
    <View
      style={{
        gap: 10,
        padding: 10,
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      {children}
    </View>
  );
}
