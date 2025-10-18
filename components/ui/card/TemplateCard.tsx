import {ThemedText} from "@/components/ThemedText";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {useTemplate} from "@/hooks/api/useTemplates";
import {Image} from "expo-image";
import {Dimensions, StyleSheet, View} from "react-native";
import {AuthorChip} from "./AuthorChip";
import {MintButton} from "./MintButton";

const WIDTH = Dimensions.get("window").width;

interface TemplateCardProps {
  collectionName: string;
  templateId: string;
  price: string;
}

export function TemplateCard({
  collectionName,
  templateId,
  price,
}: TemplateCardProps) {
  const {data: template} = useTemplate(collectionName, templateId);
  if (!template) return null;
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.header}>
          <AuthorChip author={template?.collection.author} />
          <IconSymbol color="#ffffff" name="link" size={32} />
        </View>
        <Image
          source={{
            uri: `https://xprpals.mypinata.cloud/ipfs/${template.immutable_data.img}`,
          }}
          style={styles.image}
        />
        <View style={styles.footer}>
          <IconSymbol color="#ffffff" name="heart" size={24} />
          <MintButton
            price={price}
            templateId={template.id}
            onMintPress={() => {}}
          />
        </View>
        <View style={styles.description}>
          <ThemedText>{template.immutable_data.name}</ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  wrapper: {
    borderColor: "#333333",
    overflow: "hidden",
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: 5,
  },
  image: {
    width: WIDTH,
    height: WIDTH,
  },
  header: {
    width: "100%",
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footer: {
    width: "100%",
    gap: 10,
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  description: {
    padding: 5,
    flexDirection: "row",
    alignItems: "flex-start",
  },
});
