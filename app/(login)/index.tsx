import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {ThemedButton} from "@/components/ui/ThemedButton";
import {useAppDetector} from "@/hooks/useAppDetector";
import {Link, Redirect} from "expo-router";
import {Dimensions, ScrollView, StyleSheet, View} from "react-native";

const WIDTH = Dimensions.get("window").width;

const styles = StyleSheet.create({
  viewContainer: {
    flex: 1,
    flexGrow: 1,
    height: "100%",
  },
  illustrationsWrapper: {},
  illystrationContentWrapper: {
    width: WIDTH,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    gap: 10,
    width: "100%",
    flexGrow: 1,
    flexShrink: 1,
  },
});

export default function Login() {
  const {login, session} = useXPRAuth();
  const {hasWebauth} = useAppDetector();

  return (
    <>
      {!session?.auth ? (
        <View style={styles.viewContainer}>
          <ScrollView
            horizontal={true}
            pagingEnabled={true}
            showsHorizontalScrollIndicator={false}
            disableIntervalMomentum={true}
            snapToInterval={WIDTH}
            decelerationRate={0}
            style={{
              width: "100%",
            }}
            contentContainerStyle={styles.illustrationsWrapper}
          >
            <View style={styles.illystrationContentWrapper}>
              <Link href="itms-apps://apps.apple.com/be/app/webauth/id1594500069">
                {hasWebauth && <ThemedText>Has Webauth !!</ThemedText>}
                {!hasWebauth && <ThemedText>Dont have Webauth</ThemedText>}
              </Link>
              <ThemedText>Vibe illustration 1</ThemedText>
            </View>
            <View style={styles.illystrationContentWrapper}>
              <ThemedText>Vibe illustration 2</ThemedText>
            </View>
            <View
              style={{
                width: WIDTH,
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ThemedText>Vibe illustration 3</ThemedText>
            </View>
          </ScrollView>
          <View style={styles.buttonWrapper}>
            <ThemedButton
              title="Login"
              onPress={() => login(false)}
            ></ThemedButton>
            <ThemedButton
              title="register"
              onPress={() => login(false)}
            ></ThemedButton>
          </View>
        </View>
      ) : (
        <Redirect href="/(login)/verify" />
      )}
    </>
  );
}
