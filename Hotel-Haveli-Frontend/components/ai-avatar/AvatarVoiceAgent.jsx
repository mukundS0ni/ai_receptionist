import {
  useVoiceAssistant,
  BarVisualizer,
  VoiceAssistantControlBar,
  useTrackTranscription,
  useLocalParticipant,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useEffect, useState } from "react";
import { useTracks, VideoTrack } from '@livekit/components-react';


const Message = ({ type, text }) => {
  return (
    <div className="mb-2 break-words">
      <strong className={type === "agent" ? "text-blue-500" : "text-green-500"}>
        {type === "agent" ? "Agent: " : "You: "}
      </strong>
      <span className="text-gray-800 break-words">{text}</span>
    </div>
  );
};

const AvatarVoiceAgent = () => {
  const { state, audioTrack, agentTranscriptions } = useVoiceAssistant();
  const localParticipant = useLocalParticipant();
  const { segments: userTranscriptions } = useTrackTranscription({
    publication: localParticipant.microphoneTrack,
    source: Track.Source.Microphone,
    participant: localParticipant.localParticipant,
  });
  const trackRefs = useTracks([Track.Source.Camera]);
  // Look for Tavus agent or any remote participant with video
  const agentVideoTrackRef = trackRefs.find((trackRef) => 
    trackRef.participant.identity !== localParticipant.localParticipant.identity
  );

  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const allMessages = [
      ...(agentTranscriptions?.map((t) => ({ ...t, type: "agent" })) ?? []),
      ...(userTranscriptions?.map((t) => ({ ...t, type: "user" })) ?? []),
    ].sort((a, b) => a.firstReceivedTime - b.firstReceivedTime);
    setMessages(allMessages);
  }, [agentTranscriptions, userTranscriptions]);

  return (
    <div className="flex flex-col items-center w-full p-2 space-y-3">
      <div className="w-full h-[80px]">
        <BarVisualizer state={state} barCount={5} trackRef={audioTrack} />
      </div>
      
      <div className="w-full">
        {agentVideoTrackRef ? (
          <div className="w-full h-[200px] rounded-lg overflow-hidden bg-black">
            <VideoTrack 
              trackRef={agentVideoTrackRef} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        ) : (
          <div className="text-center text-gray-600 py-2">Connecting to AI Agent...</div>
        )}
      </div>
      
      <div className="w-full">
        <VoiceAssistantControlBar />
      </div>
      
      {/* Add this if you think it is necessary */}
      {/* {messages.length > 0 && (
        <div className="p-2 max-h-[150px] overflow-y-auto w-full border border-gray-300 rounded-lg bg-gray-50">
          <div className="min-w-0">
            {messages.map((msg, idx) => (
              <Message key={idx} type={msg.type} text={msg.text} />
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default AvatarVoiceAgent;