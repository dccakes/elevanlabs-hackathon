"use client";

import { useEffect, useRef } from "react";

interface ElevenLabsWidgetProps {
  agentId: string;
  patientId: string;
  patientName: string;
}

// Extend the HTMLElementTagNameMap for the custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          "agent-id": string;
          "dynamic-variables"?: string;
        },
        HTMLElement
      >;
    }
  }
}

export function ElevenLabsWidget({ agentId, patientId, patientName }: ElevenLabsWidgetProps) {
  const scriptLoaded = useRef(false);

  useEffect(() => {
    // Load the ElevenLabs widget script only once
    if (!scriptLoaded.current && typeof window !== "undefined") {
      const existingScript = document.querySelector(
        'script[src="https://unpkg.com/@elevenlabs/convai-widget-embed"]'
      );
      
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
        script.async = true;
        script.type = "text/javascript";
        document.body.appendChild(script);
      }
      scriptLoaded.current = true;
    }
  }, []);

  // Create dynamic variables JSON string
  // Pass patient_id directly and user_name (required by agent)
  const dynamicVariables = JSON.stringify({
    patient_id: patientId,
    user_name: patientName,
  });

  return (
    <elevenlabs-convai 
      agent-id={agentId}
      dynamic-variables={dynamicVariables}
    />
  );
}

