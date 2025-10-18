import {SwipeCard} from "@/components/ui/swipe-card/SwipeCard";
import {Link} from "expo-router";
import {useState} from "react";
import {View} from "react-native";

export default function Index() {
  const [modalVisible, setModalVisible] = useState(false);
  const [content, setContent] = useState<"prompt" | "prompLib">("prompt");
  const [prompt, setPrompt] = useState<string>("");
  return (
    <View>
      <Link href="/(login)">login</Link>
      <SwipeCard />

      {/* <DragableModal
        visible={modalVisible}
        title="Enhance with AI"
        onCloseComplete={() => {
          setModalVisible(false);
        }}
      >
        {content === "prompt" ? (
          <EnhanceActionSheet
            prompt={prompt}
            promptChange={setPrompt}
            onComplete={() => {
              setContent(content === "prompt" ? "prompLib" : "prompt");
            }}
          />
        ) : (
          <View style={{flex: 1, backgroundColor: "blue", padding: 10}}>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Text>Index</Text>
            <Input
              onChangeText={text => {
                setPrompt(text);
              }}
            />
            <Button
              title="Change content"
              onPress={() => {
                setContent(content === "prompt" ? "prompLib" : "prompt");
              }}
            />
          </View>
        )}
      </DragableModal>
      <Button
        title="Open Modal"
        onPress={() => {
          setModalVisible(true);
        }}
      /> */}
    </View>
  );
}
