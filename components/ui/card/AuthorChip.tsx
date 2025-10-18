import {ThemedText} from "@/components/ThemedText";
import {useAuthor} from "@/hooks/api/useAuthor";
import {Image} from "expo-image";
import {StyleSheet, View} from "react-native";

export function AuthorChip({author}: {author: string}) {
  const {data: authorData} = useAuthor(author);

  if (!authorData) return null;
  return (
    <View style={styles.container}>
      <Image
        source={{uri: `data:image/png;base64,${authorData.avatar}`}}
        style={styles.image}
      />
      <ThemedText>
        {authorData.name == "" ? author : authorData.name}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 40,

    borderWidth: 1,
    borderColor: "white",
  },
});
