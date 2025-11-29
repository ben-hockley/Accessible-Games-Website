import { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export default function useVoiceAssistant(micEnabled, { 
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
  clearReview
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

    // page navigation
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
        if(!isAwake || !micEnabled) return;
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
        setLastCommandTime(Date.now());
        setDisplayTranscript("Scroll up");
        window.scrollBy({ top: -400, behavior: "smooth" });
        resetTranscript();
      }
    },

    // scroll down
    {
      command: ["scroll down"],
      callback: () => {
        if (!micEnabled || !isAwake) return;
        setLastCommandTime(Date.now());
        setDisplayTranscript("Scroll down");
        window.scrollBy({ top: 400, behavior: "smooth" });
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

        if(!isAwake || !micEnabled) return;
        if(focusReviewBox?.current){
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
        if(!isAwake || !micEnabled) {
          return;
        }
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
          if(setReviewRating?.current){
            setReviewRating.current(rating);
          }
          setDisplayTranscript(`Set rating to ${rating} stars`);
        }else{
          setDisplayTranscript("Please provide a rating between 1 and 5 stars");
        }
        resetTranscript();
      }
    },


    {
      command: [
        "start dictation",
        "begin dictation",
        "write review",
        "start writing",
        "start review"
      ],
      callback: () => {
        if (!isAwake || !micEnabled) return;

        setIsDictating(true);             
        setDisplayTranscript("Dictation started");

        if (focusReviewBox?.current) {
          focusReviewBox.current();      
        }
        
        resetTranscript();
      }
    },

    {
      command: [
        "stop review",
        "end review",
        "stop writing"
      ],
      callback: () => {
        if(!isAwake || !micEnabled || !isDictating) return;
        if(setVoiceReviewText?.current){
          const cleaned = transcript
          .replace(/stop review/gi, "")
          .replace(/end review/gi, "")
          .replace(/stop writing/gi, "")
          .trim();
          setVoiceReviewText?.current(cleaned);
        }
        setIsDictating(false);
        setDisplayTranscript("Dictation stopped");
        resetTranscript();
      }
    },

    {
      command: [
        "submit review",
        "post review",
        "send review"
      ],
      callback: async () => {
        if(!isAwake || !micEnabled) return;
        setDisplayTranscript("Review submitted");
        submitReview?.current?.();
        resetTranscript();
      }
    },

    {
      command: [
        "clear review",
        "reset review",
        "delete review"
      ],
      callback: () => {
        if(!isAwake || !micEnabled) return;
        clearReview.current?.();
        setDisplayTranscript("Review cleared");
        resetTranscript();
      }
    },

    // Editing reviews via voice commands -- not working yet
    // {
    //   command:[
    //     "edit review"
    //   ],
    //   callback: () => {
    //     if(!isAwake || !micEnabled) return;
    //     openEditModalViaVoice?.();
    //     setDisplayTranscript("Opening review edit modal");
    //     resetTranscript();
    //   }
    // },

    // {
    //   command:[
    //     "change rating to * stars",
    //     "update rating to * stars"
    //   ],
    //   callback: (stars) => {
    //     if(!isAwake || !micEnabled) return;
    //     const rating = parseInt(stars);
    //     if (rating >= 1 && rating <= 5) {
    //       setReviewRating?.current?.(rating);
    //       setDisplayTranscript(`Set rating to ${rating} stars`);
    //     }
    //     resetTranscript();
    //   }
    // },

    // {
    //   command:[
    //     "change review to *",
    //     "update review to *"
    //   ],
    //   callback: (reviewText) => {
    //     if(!isAwake || !micEnabled) return;
    //     setReviewText?.(reviewText);
    //     setDisplayTranscript("Review text updated");
    //     resetTranscript();
    //   }
    // },
    
    // {
    //   command:[
    //     "cancel edit",
    //     "close edit"
    //   ],
    //   callback: () => {
    //     if(!isAwake || !micEnabled) return;
    //     closeEditModalViaVoice?.();
    //     setDisplayTranscript("Closing review edit modal");
    //     resetTranscript();
    //   }
    // }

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
    if (!displayTranscript) return;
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

  useEffect(() => {
    if (!isDictating) return;
    if(!setVoiceReviewText?.current) return;
    setVoiceReviewText.current(transcript);
  }, [transcript, isDictating]);


  return { redirectUrl, isAwake, transcript, displayTranscript, clearDisplayTranscript, isDictating };
}
