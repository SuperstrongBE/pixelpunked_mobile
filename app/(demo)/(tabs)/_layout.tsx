import {HapticTab} from "@/components/HapticTab";
import {ExpendableTabsScreen} from "@/components/navigation/ExpendableTabsScreen";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {Tabs} from "expo-router";

export default function DemoLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          bottom: 0,
          height: 80,
          justifyContent: "space-around",
          alignItems: "flex-end",
        },
      }}
    >
      <Tabs.Screen
        name="empty"
        options={{
          headerShown: false,
          title: "cool",
          tabBarStyle: {
            position: "absolute",
            justifyContent: "space-around",
            alignItems: "flex-end",
          },
          tabBarButton: () => (
            <ExpendableTabsScreen radius={80} center={{x: 30, y: 30}}>
              <HapticTab
                onPress={() => {
                  console.log("plus");
                }}
              >
                <IconSymbol name={"plus"} color="white" size={20} />
              </HapticTab>
              <HapticTab
                onPress={() => {
                  console.log("minus");
                }}
              >
                <IconSymbol name={"minus"} color="white" size={20} />
              </HapticTab>
              <HapticTab
                onPress={() => {
                  console.log("divide");
                }}
              >
                <IconSymbol name={"divide"} color="white" size={20} />
              </HapticTab>
            </ExpendableTabsScreen>
          ),
        }}
      />
    </Tabs>
  );
}
