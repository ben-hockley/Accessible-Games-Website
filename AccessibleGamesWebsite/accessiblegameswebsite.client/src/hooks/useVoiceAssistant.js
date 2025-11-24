import { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export default function useVoiceAssistant() {

  const [redirectUrl, setRedirectUrl] = useState("");
  const [isAwake, setIsAwake] = useState(false);
  const [lastCommandTime, setLastCommandTime] = useState(Date.now());

  function handleVoiceNavigation(spokenPage) {
    const cleaned = spokenPage.toLowerCase().trim();

    const synonyms = {
      home: ["home", "homepage", "main page"],
      login: ["login", "log in", "sign in", "sign-in", "account login"],
      register: ["register", "sign up", "sign-up", "create account"],
      "privacy policy": ["privacy policy", "privacy", "policy"],
      "contact us": ["contact", "contact us", "support"],
      "accessibility statement": ["accessibility", "accessibility statement"]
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
        setIsAwake(true);
        setLastCommandTime(Date.now());
      }
    },
    {
      command: ["open *", "go to *", "navigate to *", "take me to *"],
      callback: (spokenPage) => {
        if (!isAwake) return;
        setLastCommandTime(Date.now());
        handleVoiceNavigation(spokenPage);
      }
    },
    {
      command: ["scroll up"],
      callback: () => {
        if (!isAwake) return;
        setLastCommandTime(Date.now());
        window.scrollBy({ top: -400, behavior: "smooth" });
      }
    },
    {
      command: ["scroll down"],
      callback: () => {
        if (!isAwake) return;
        setLastCommandTime(Date.now());
        window.scrollBy({ top: 400, behavior: "smooth" });
      }
    }
  ];

  const { transcript } = useSpeechRecognition({ commands });

  useEffect(() => {
    SpeechRecognition.startListening({ continuous: true });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isAwake && Date.now() - lastCommandTime > 30000) {
        setIsAwake(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isAwake, lastCommandTime]);

  return { redirectUrl, isAwake, transcript };
}
