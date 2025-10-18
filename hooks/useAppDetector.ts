import {useEffect, useState} from "react";
import {Linking} from "react-native";

export const useAppDetector = () => {
  const [hasWebauth, setHasWebauth] = useState(false);

  useEffect(() => {
    Linking.canOpenURL("proton://").then(canOpen => {
      setHasWebauth(canOpen);
      console.log("canOpen", canOpen);
    });
  }, []);

  return {hasWebauth};
};
