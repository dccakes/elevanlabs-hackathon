"use client";

import { useConversation } from "@elevenlabs/react";
import { useCallback, useState } from "react";

interface ElevenLabsAgentProps {
  patientId: string;
  patientName: string;
  agentId: string;
}

export function ElevenLabsAgent({ patientId, patientName, agentId }: ElevenLabsAgentProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const conversation = useConversation({
    onConnect: () => console.log("Connected to ElevenLabs"),
    onDisconnect: () => console.log("Disconnected from ElevenLabs"),
    onMessage: (message) => console.log("Message:", message),
    onError: (error) => console.error("Error:", error),
  });

  const startConversation = useCallback(async () => {
    try {
      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Start the conversation with patient context
      await conversation.startSession({
        agentId: agentId,
        dynamicVariables: {
          patient_id: patientId,
          patient_name: patientName,
        },
      });
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  }, [conversation, agentId, patientId, patientName]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const isConnected = conversation.status === "connected";
  const isSpeaking = conversation.isSpeaking;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Panel */}
      {isExpanded && (
        <div className="mb-4 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-80 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h3 className="font-semibold">AI Health Assistant</h3>
                  <p className="text-xs text-white/80">
                    {isConnected ? "Listening..." : "Ready to help"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Patient Context */}
            <div className="mb-4 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Currently viewing:
              </p>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                {patientName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ID: {patientId.slice(0, 12)}...
              </p>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center justify-center mb-4">
              <div className={`relative ${isConnected ? "animate-pulse" : ""}`}>
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isConnected 
                    ? isSpeaking 
                      ? "bg-purple-100 dark:bg-purple-900/50 ring-4 ring-purple-300 dark:ring-purple-700" 
                      : "bg-blue-100 dark:bg-blue-900/50 ring-4 ring-blue-300 dark:ring-blue-700"
                    : "bg-slate-100 dark:bg-slate-700"
                }`}>
                  <span className="text-3xl">
                    {isConnected ? (isSpeaking ? "🗣️" : "👂") : "🎙️"}
                  </span>
                </div>
                {isConnected && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Status Text */}
            <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-4">
              {isConnected 
                ? isSpeaking 
                  ? "AI is speaking..."
                  : "Listening for your question..."
                : "Click below to start talking"
              }
            </p>

            {/* Control Button */}
            <button
              onClick={isConnected ? stopConversation : startConversation}
              className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                isConnected
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              }`}
            >
              {isConnected ? "End Conversation" : "Start Conversation"}
            </button>

            {/* Suggestions */}
            {!isConnected && (
              <div className="mt-4 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Try asking:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "What medications?",
                    "Next appointment?",
                    "Treatment status?",
                  ].map((suggestion) => (
                    <span
                      key={suggestion}
                      className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-full"
                    >
                      {suggestion}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isConnected
            ? "bg-gradient-to-r from-green-500 to-emerald-500"
            : "bg-gradient-to-r from-blue-600 to-purple-600"
        }`}
      >
        <span className="text-2xl text-white">
          {isExpanded ? "💬" : "🤖"}
        </span>
        {isConnected && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
        )}
      </button>
    </div>
  );
}

