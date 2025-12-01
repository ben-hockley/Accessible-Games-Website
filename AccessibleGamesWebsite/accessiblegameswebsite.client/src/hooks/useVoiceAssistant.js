import { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export default function useVoiceAssistant(
  micEnabled,
  {
    setSelectedGenres,
    setSelectedAccessibilities,
    genreMap,
    accessibilityMap,
    setShowVoiceHelp,
    setHelpTab,
    focusReviewBox,
    setReviewRating,
    setVoiceReviewText,
    closeEditModalViaVoice,
    openEditModalViaVoice,
    submitReview,
    clearReview,
    games = [],
    navigate
  } = {}
) {

  const [redirectUrl, setRedirectUrl] = useState("");
  const [isAwake, setIsAwake] = useState(false);
  const [lastCommandTime, setLastCommandTime] = useState(Date.now());
  const [displayTranscript, setDisplayTranscript] = useState("");
  const [isDictating, setIsDictating] = useState(false);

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
      browse: ["browse", "browse games", "game browser", "games"],
      favourites: ["favourites", "favorites", "my favourites", "my favorites"],
      "my reviews": ["my reviews", "user reviews", "reviews"]
    };

    for (const page in synonyms) {
      if (synonyms[page].some(s => cleaned.includes(s))) {
        setRedirectUrl(page);
        return;
      }
    }

    setRedirectUrl(cleaned);
  }

  
  function getGameId(g) {
    return g?.gameId ?? g?.id ?? g?.GameID ?? null;
  }

  // select game by name and replacing punctuation, articles, and extra spaces
  function normalise(str){
    return str
    .toLowerCase()
    .replace(/[:\-–—.,!?'"()]/g, "")
    .replace(/\b(the|of|and|a|an)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
  }

  async function selectGameByName(name) {
    if (!navigate) return;

    if (games.length === 0) {
      setDisplayTranscript("Games are still loading…");
      return;
    }

    const cleaned = normalise(name);

    const match = games.find(g => {
    const raw = (g.gameName ?? g.title ?? "");
    const normalisedGame = normalise(raw);
    return normalisedGame.includes(cleaned) || cleaned.includes(normalisedGame);
});


    if (!match) {
      setDisplayTranscript(`No game found for "${name}"`);
      return;
    }

    const id = getGameId(match);
    if (!id) {
      setDisplayTranscript("Game found but missing ID");
      return;
    }

    navigate(`/game/${id}`, { state: { game: match } });
    setDisplayTranscript(`Opening ${match.gameName ?? match.title}`);
  }

  const commands = [

    // Waking up the voice assistant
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

    // open game details
    {
      command: ["open game *", "select game *", "show game *"],
      callback: async (gameName) => {
        if (!micEnabled) return;

        await selectGameByName(gameName);
        setLastCommandTime(Date.now());

        // Delay prevents wiping gameName too early
        setTimeout(() => resetTranscript(), 200);
      }
    },

    // PAGE NAVIGATION
    {
      command: ["open *", "go to *", "navigate to *", "take me to *"],
      callback: (spokenPage) => {
        if (spokenPage.toLowerCase().trim().startsWith("game ")) return;
        if (!micEnabled || !isAwake) return;
        setLastCommandTime(Date.now());
        setDisplayTranscript(`Navigating to ${spokenPage}`);
        handleVoiceNavigation(spokenPage);
        setTimeout(() => resetTranscript(), 200);
      }
    },

    // show voice help modal
    {
      command: ["help", "voice commands", "help me", "show voice commands"],
      callback: () => {
        setShowVoiceHelp?.(true);
        setHelpTab?.("help");
        setDisplayTranscript("Opening voice commands");
        resetTranscript();
      }
    },

    // close voice help modal
    {
      command: ["close help", "close voice help", "close voice commands", "exit help"],
      callback: () => {
        if (!isAwake || !micEnabled) return;
        setShowVoiceHelp?.(false);
        setDisplayTranscript("Closing voice help");
        resetTranscript();
      }
    },

    // show navigation commands
    {
      command: ["navigation commands", "show navigation commands", "open navigation commands"],
      callback: () => {
        setShowVoiceHelp?.(true);
        setHelpTab?.("navigation");
        setDisplayTranscript("Opening navigation commands");
        resetTranscript();
      }
    },

    // show filtering commands
    {
      command: ["filtering commands", "show filtering commands", "open filtering commands"],
      callback: () => {
        setShowVoiceHelp?.(true);
        setHelpTab?.("filtering");
        setDisplayTranscript("Opening filtering commands");
        resetTranscript();
      }
    },

    // showShow reviews commands
    {
      command: ["review commands", "show review commands", "open review commands"],
      callback: () => {
        setShowVoiceHelp?.(true);
        setHelpTab?.("rating_reviews");
        setDisplayTranscript("Opening reviews commands");
        resetTranscript();
      }
    },

    // filtering commands
    {
      command: [
        "filter *",
        "filter by *",
        "select * filter",
      ],
      callback: (phrase) => {
        const cleaned = phrase.toLowerCase().trim();

        // genre filters
        Object.keys(genreMap || {}).forEach(label => {
          if (cleaned.includes(label)) {
            setSelectedGenres?.(prev => [
              ...new Set([...prev, genreMap[label]])
            ]);
          }
        });

        // accessibility filters
        Object.keys(accessibilityMap || {}).forEach(label => {
          if (cleaned.includes(label)) {
            setSelectedAccessibilities?.(prev => [
              ...new Set([...prev, accessibilityMap[label]])
            ]);
          }
        });

        resetTranscript();
      }
    },

    // clearing filters
    {
      command: [
        "clear filters",
        "reset filters",
        "remove all filters",
        "clear all filters",
        "reset all filters"
      ],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        setSelectedGenres?.([]);
        setSelectedAccessibilities?.([]);
        setLastCommandTime(Date.now());
        setDisplayTranscript("Cleared all filters");
        resetTranscript();
      }
    },

    // clear one filter
    {
      command: [
        "clear the * filter",
        "remove the * filter",
        "unselect the * filter"
      ],
      callback: (phrase) => {
        const cleaned = phrase.toLowerCase().trim();
        // genre filters
        Object.keys(genreMap || {}).forEach(label => {
          if (cleaned.includes(label)) {
            setSelectedGenres?.(prev => prev.filter(id => id !== genreMap[label]));
          }
        });

        // accessibility filters
        Object.keys(accessibilityMap || {}).forEach(label => {
          if (cleaned.includes(label)) {
            setSelectedAccessibilities?.(prev => prev.filter(id => id !== accessibilityMap[label]));
          }
        });

        setDisplayTranscript(`Cleared ${phrase} filter`);
        resetTranscript();
      }
    },

    // scroll up
    {
      command: ["scroll up"],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        window.scrollBy({ top: -400, behavior: "smooth" });
        setDisplayTranscript("Scroll up");
        resetTranscript();
      }
    },

    // scroll down
    {
      command: ["scroll down"],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        window.scrollBy({ top: 400, behavior: "smooth" });
        setDisplayTranscript("Scroll down");
        resetTranscript();
      }
    },

    // Leaving reviews
    {
      command: [
        "leave a review", 
        "write a review",
        "add a review"
      ],
      callback: () => {
        setDisplayTranscript("Ready to write review");
        resetTranscript();
        if (isAwake && micEnabled && focusReviewBox?.current) {
          focusReviewBox.current();
        }
      }
    },

    {
      command: [
        "rate this game * stars",
        "set rating to * stars",
        "give it * stars"
      ],
      callback: (stars) => {
        if (!micEnabled) return;
        const numWords = {
          "one": 1,
          "two": 2,
          "three": 3,
          "four": 4,
          "five": 5
        };
        let rating = parseInt(stars);
        if (isNaN(rating)) {
          const cleaned = stars.toLowerCase().trim();
          rating = numWords[cleaned] || 0;
        }
        if (rating >= 1 && rating <= 5) {
          setReviewRating?.current?.(rating);
          setDisplayTranscript(`Set rating to ${rating} stars`);
        }else{
          setDisplayTranscript("Please provide a rating between 1 and 5 stars");
        }
        resetTranscript();
      }
    },

    // Start listening
    {
      command: [
        "start dictation",
        "begin dictation",
        "write review",
        "start writing",
        "start review"
      ],
      callback: () => {
        if (!micEnabled) return;
        setIsDictating(true);
        setDisplayTranscript("Dictation started");
        focusReviewBox?.current?.();
        resetTranscript();
      }
    },

    // stop listening
    {
      command: ["stop review", "end review", "stop writing"],
      callback: () => {
        if (!micEnabled || !isDictating) return;

        const cleaned = transcript
          .replace(/stop review/gi, "")
          .replace(/end review/gi, "")
          .replace(/stop writing/gi, "")
          .trim();
        setVoiceReviewText?.current?.(cleaned);
        setIsDictating(false);
        setDisplayTranscript("Dictation stopped");
        resetTranscript();
      }
    },

    // submit review
    {
      command: [
        "submit review",
        "post review",
        "send review"
      ],
      callback: () => {
        if (!micEnabled) return;
        submitReview?.current?.();
        setDisplayTranscript("Review submitted");
        resetTranscript();
      }
    },

    // clear review
    {
      command: [
        "clear review",
        "reset review",
        "delete review"
      ],
      callback: () => {
        if (!micEnabled) return;
        clearReview?.current?.();
        setDisplayTranscript("Review cleared");
        resetTranscript();
      }
    }
  ];
  const { transcript, resetTranscript } = useSpeechRecognition({ commands });

  // mic listening
  useEffect(() => {
    SpeechRecognition.startListening({ continuous: true });
  }, [micEnabled, isAwake]);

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
    if (!displayTranscript) return;
    resetTranscript();
  }, [displayTranscript]);

  
  useEffect(() => {
    if (!redirectUrl) return;

    const timer = setTimeout(() => {
      setRedirectUrl("");
    }, 200);

    return () => clearTimeout(timer);
  }, [redirectUrl]);

  // mic enable/disable
  useEffect(() => {
    if (!micEnabled) {
      SpeechRecognition.stopListening();
      resetTranscript();
      return;
    }
    SpeechRecognition.startListening({ continuous: true });
  }, [micEnabled]);

  useEffect(() => {
    if (isDictating && setVoiceReviewText?.current) {
      setVoiceReviewText.current(transcript);
    }
  }, [transcript, isDictating]);

  return {
    redirectUrl,
    isAwake,
    transcript,
    displayTranscript,
    clearDisplayTranscript,
    isDictating
  };
}
