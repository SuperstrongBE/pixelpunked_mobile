import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {Link, LinkSession} from "@proton/link";
import {ProtonSDK, ProtonSDKOptions} from "proton-react-native-sdk";
import {Linking} from "react-native";

type XPRAuthContextType = {
  login: (restoreSession: boolean) => Promise<{
    session: LinkSession | null | undefined;
    link: Link | null | undefined;
  }>;
  logout: () => Promise<void>;
  setReturnUrl: (_: string) => void;
  session: LinkSession | null | undefined;
  link: Link | null | undefined;
  hasWebauth: boolean;
};

const XPRProviderContext = createContext<XPRAuthContextType>({
  login: (_: boolean) => Promise.resolve({session: null, link: null}),
  logout: () => Promise.resolve(),
  setReturnUrl: (_: string) => {},
  session: null,
  link: null,
  hasWebauth: false,
});

export const XPRProvider = ({
  children,
  config,
}: {
  children: ReactNode;
  config: ProtonSDKOptions;
}) => {
  // Super basic: always not authenticated
  const [session, setSession] = useState<LinkSession | null | undefined>(null);
  const [link, setLink] = useState<Link | null | undefined>(null);
  const [hasWebauth, setHasWebauth] = useState(false);
  const urlRef = useRef<string>("futureshitmobile:///");

  const extendedConfig = useMemo(
    () => ({
      ...config,
      getReturnUrl: () => {
        console.log("returnUrl", urlRef.current);
        return urlRef.current;
      },
    }),
    [config]
  );

  const sdk = useMemo(() => new ProtonSDK(extendedConfig), [extendedConfig]);

  const login = useCallback(
    async (restoreSession: boolean = false) => {
      const {session, link} = await sdk.login(restoreSession);
      setSession(session);
      setLink(link);
      return {session, link};
    },
    [sdk]
  );

  const logout = useCallback(async () => {
    if (!sdk) return;
    if (!link || !session) return;
    await sdk?.logout(link, session);
    setSession(null);
    setLink(null);
  }, [session, link, sdk]);

  useEffect(() => {
    Linking.canOpenURL(`${config.scheme}://`).then(canOpen => {
      setHasWebauth(canOpen);
    });
  }, []);

  const setReturnUrl = useCallback((url: string) => {
    urlRef.current = url;
  }, []);

  const value = useMemo(
    () => ({login, logout, setReturnUrl, session, link, hasWebauth}),
    [login, logout, setReturnUrl, session, link, hasWebauth]
  );

  return (
    <XPRProviderContext.Provider value={value}>
      {children}
    </XPRProviderContext.Provider>
  );
};

export function useXPRAuth() {
  return useContext(XPRProviderContext);
}
