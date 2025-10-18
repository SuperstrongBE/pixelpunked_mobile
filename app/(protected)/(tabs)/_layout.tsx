import {router, Tabs} from "expo-router";
import React, {useRef, useState} from "react";
import {Platform} from "react-native";

import {HapticTab} from "@/components/HapticTab";
import {ThemedText} from "@/components/ThemedText";
import {
  ImportSource,
  ImportSourceActionSheet,
} from "@/components/ui/action-sheets/ImportSourceActionSheet";
import {
  PostActionSheet,
  PostActionSheetType,
} from "@/components/ui/action-sheets/PostActionSheet";
import {
  DragableModal,
  DragableModalHandle,
} from "@/components/ui/DragableModal/DragableModal";
import {IconSymbol} from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import {Colors} from "@/constants/Colors";
import {useColorScheme} from "@/hooks/useColorScheme";
import * as ImagePicker from "expo-image-picker";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const postModalRef = useRef<DragableModalHandle>(null);
  const importSourceModalRef = useRef<DragableModalHandle>(null);
  const [isPostModalVisible, setIsPostModalVisible] = useState<boolean>(false);
  const [isImportSourceModalVisible, setIsImportSourceModalVisible] =
    useState<boolean>(false);

  const handleImportSource = async (source: ImportSource) => {
    if (source === "gallery") {
      await handleImportGallery();
      importSourceModalRef.current?.closeModal(() => {
        setIsImportSourceModalVisible(false);
      });
    }
  };

  const handleImportGallery = async () => {
    console.log("import gallery");
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled && result.assets && result.assets.length > 0) {
      console.log(result.assets[0].uri);
      router.push({
        pathname: "/(protected)/(tabs)/(add-post)/post",
        params: {
          uri: result.assets[0].uri ?? null,
        },
      });
    }
  };

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarShowLabel: false,
          sceneStyle: {
            marginBottom: 80,
          },
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: Platform.select({
            ios: {
              paddingTop: 10,
              height: 80,
              backgroundColor: "black",
              justifyContent: "center",
              alignItems: "center",
              position: "absolute",
              bottom: 0,

              // Use a transparent background on iOS to show the blur effect
            },
            default: {},
          }),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({color}) => (
              <IconSymbol size={28} name="house.fill" color={color} />
            ),
            tabBarLabel: () => {
              return <ThemedText>Home</ThemedText>;
            },
          }}
        />

        <Tabs.Screen
          name="explore"
          options={{
            title: "Explore",
            tabBarIcon: ({color}) => (
              <IconSymbol size={28} name="paperplane.fill" color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="(add-post)"
          listeners={{
            tabPress: e => {
              e.preventDefault();
              //handleAddPost();
              console.log("open modal", postModalRef.current);
              setIsPostModalVisible(true);
              //modalRef.current?.openModal();
            },
          }}
          options={{
            title: "Add post",

            tabBarIcon: ({color}) => (
              <IconSymbol
                color={color}
                style={{
                  borderColor: color,
                  borderWidth: 2,
                  borderRadius: 5,
                  padding: 10,
                  width: 28,
                  height: 28,
                }}
                name="plus"
              />
            ),
            tabBarLabel: () => null,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "profile",
            tabBarIcon: ({color}) => (
              <IconSymbol size={28} name="person" color={color} />
            ),
            tabBarLabel: () => null,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "settings",
            tabBarIcon: ({color}) => (
              <IconSymbol size={28} name="gearshape" color={color} />
            ),
            tabBarLabel: () => null,
          }}
        />
      </Tabs>
      <DragableModal
        title="Select import source"
        ref={importSourceModalRef}
        visible={isImportSourceModalVisible}
        height={300}
        expanded={true}
        onCloseComplete={() => {
          console.log("close import source modal");
          setIsImportSourceModalVisible(false);
        }}
      >
        <ImportSourceActionSheet onSelect={handleImportSource} />
      </DragableModal>
      <DragableModal
        title="Add post"
        ref={postModalRef}
        visible={isPostModalVisible}
        height={300}
        expanded={true}
        onCloseComplete={() => {
          console.log("close post modal");
          setIsPostModalVisible(false);
        }}
      >
        <PostActionSheet
          onSelect={type => {
            if (type === PostActionSheetType.IMPORT) {
              console.log("open import source modal");

              postModalRef.current?.closeModal(() => {
                setIsPostModalVisible(false);
                setIsImportSourceModalVisible(true);
              });
            }
            if (type === PostActionSheetType.CAPTURE) {
              router.push("/(protected)/(tabs)/(add-post)");
            }
            if (type === PostActionSheetType.GENERATE) {
              router.push("/(protected)/(tabs)/(add-post)/generate");
            }
          }}
        />
      </DragableModal>
    </>
  );
}
