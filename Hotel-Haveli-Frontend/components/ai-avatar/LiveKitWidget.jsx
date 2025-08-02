import { useState, useCallback, useEffect } from "react";
import { LiveKitRoom, RoomAudioRenderer } from "@livekit/components-react";
import "@livekit/components-styles";
import AvatarVoiceAgent from "./AvatarVoiceAgent";


const LiveKitWidget = ({ setShowSupport }) => {
  const [token, setToken] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const getToken = useCallback(async () => {
    try {
      console.log("run");
      const response = await fetch(
        `/api/getToken?name=${encodeURIComponent("admin")}`
      );
      const token = await response.text();
      
      setToken(token);
      setIsConnecting(false);
    } catch (error) {
      console.error(error);
      setIsConnecting(false);
    }
  }, []);

  useEffect(() => {
    getToken();
  }, [getToken]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 w-[600px] max-h-[90vh] overflow-y-auto">
      <div className="flex flex-col gap-2">
        {isConnecting ? (
          <div className="flex flex-col gap-2">
            <h2>Connecting to support...</h2>
            <button
              type="button"
              className="bg-gray-200 text-gray-800 rounded px-4 py-2 mt-2 w-full hover:bg-gray-300 transition"
              onClick={() => setShowSupport(false)}
            >
              Cancel
            </button>
          </div>
        ) : token ? (
          <LiveKitRoom
            serverUrl="wss://personalassistanttest-u6pspqs0.livekit.cloud"
            token={token}
            connect={true}
            video={false}
            audio={true}
            onDisconnected={() => {
              setShowSupport(false);
              setIsConnecting(true);
            }}
          >
            <RoomAudioRenderer />
            <AvatarVoiceAgent />
          </LiveKitRoom>
        ) : null}
      </div>
    </div>
  );
};

export default LiveKitWidget;