import { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export default function useVoiceAssistant(micEnabled) {

  const [redirectUrl, setRedirectUrl] = useState("");
  const [isAwake, setIsAwake] = useState(false);
  const [lastCommandTime, setLastCommandTime] = useState(Date.now());
  const [displayTranscript, setDisplayTranscript] = useState("");

  function clearDisplayTranscript() {
    setDisplayTranscript("");
  }

  function handleVoiceNavigation(spokenPage) {
    const cleaned = spokenPage.toLowerCase().trim();

    const synonyms = {
      home: ["home", "homepage", "main page"],
      login: ["login", "log in", "sign in", "sign-in", "account login"],
      register: ["register", "sign up", "sign-up", "create account"],
      "privacy policy": ["privacy policy", "privacy", "policy"],
      "contact us": ["contact", "contact us", "support"],
      "accessibility statement": ["accessibility", "accessibility statement"],
      "browse": ["browse", "browse games", "game browser", "games"]
    };

    for (const page in synonyms) {
      if (synonyms[page].some(s => cleaned.includes(s))) {
        setRedirectUrl(page);
        return;
      }
    }

    setRedirectUrl(cleaned);
  }

  const commands = [
    {
      command: ["wake up", "hello", "hi"],
      callback: () => {
        if (!micEnabled) return;
        setIsAwake(true);
        setLastCommandTime(Date.now());
        setDisplayTranscript("Assistant is now awake.");
        resetTranscript();
      }
    },
    {
      command: ["open *", "go to *", "navigate to *", "take me to *"],
      callback: (spokenPage) => {
        if (!micEnabled || !isAwake) return;
        setLastCommandTime(Date.now());
        setDisplayTranscript(`Navigating to ${spokenPage}`);
        handleVoiceNavigation(spokenPage);
        resetTranscript();
      }
    },
    {
      command: ["scroll up"],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        setLastCommandTime(Date.now());
        setDisplayTranscript("Scroll up");
        window.scrollBy({ top: -400, behavior: "smooth" });
        resetTranscript();
      }
    },
    {
      command: ["scroll down"],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        setLastCommandTime(Date.now());
        setDisplayTranscript("Scroll down");
        window.scrollBy({ top: 400, behavior: "smooth" });
        resetTranscript();
      }
    }
  ];

  const { transcript, resetTranscript } = useSpeechRecognition({ commands });

  useEffect(() => {
    SpeechRecognition.startListening({ continuous: true });
  }, []);

  // Auto-sleep after 30 seconds of inactivity
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAwake && Date.now() - lastCommandTime > 30000) {
        setIsAwake(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isAwake, lastCommandTime]);


  // Clear display transcript after 2 seconds
  useEffect(() => {
    if (!displayTranscript) return;
    const timeout = setTimeout(() => {
    clearDisplayTranscript();
    }, 2000);
    return () => clearTimeout(timeout);
    }, [displayTranscript]);

    useEffect(() => {
      if(!displayTranscript) return;
      resetTranscript();
    }, [displayTranscript]);

    useEffect(() => {
      if (!micEnabled) {
      SpeechRecognition.stopListening();
      resetTranscript();
      return;
      }
      SpeechRecognition.startListening({ continuous: true });
    }, [micEnabled]);

  return { redirectUrl, isAwake, transcript, displayTranscript, clearDisplayTranscript };
}
