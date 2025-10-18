import {useQueryClient} from "@tanstack/react-query";
import {createContext} from "react";

const InvalidationContext = createContext<{socket: WebSocket} | null>(null);

export const InvalidationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const wsUrl = "ws://192.168.0.227:3005";
  const queryClient = useQueryClient();
  const socket = new WebSocket(wsUrl);

  socket.onopen = event => {
    console.log("✅ WebSocket connected successfully", event);
  };

  socket.onerror = error => {
    console.log("❌ WebSocket error:", error);
    console.log("❌ Error details:", JSON.stringify(error, null, 2));
  };

  socket.onclose = event => {
    console.log("🔒 WebSocket closed:", {
      code: event.code,
      reason: event.reason,
      wasClean: event.wasClean,
    });
  };

  socket.onmessage = event => {
    const invalidationKey = event.data.split("/");
    queryClient.invalidateQueries({queryKey: invalidationKey});
  };

  return (
    <InvalidationContext.Provider value={{socket}}>
      {children}
    </InvalidationContext.Provider>
  );
};
