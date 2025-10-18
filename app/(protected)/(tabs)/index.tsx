import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import {TemplateCard} from "@/components/ui/card/TemplateCard";
import {usePosts} from "@/hooks/api/usePosts";
import {useQueryClient} from "@tanstack/react-query";
import {useState} from "react";

export default function HomeScreen() {
  const queryClient = useQueryClient();

  const [refreshing, setRefreshing] = useState(false);
  const {data: posts} = usePosts();

  const onRefresh = () => {
    setRefreshing(true);
    queryClient.invalidateQueries({queryKey: ["posts"]});
    setRefreshing(false);
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollContainer}
      >
        {posts?.map(post => (
          <TemplateCard
            key={post.templateId}
            collectionName={post.collection}
            templateId={post.templateId}
            price={post.mintPrice}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexDirection: "column",
    gap: 20,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
