import React, { useState, useEffect } from "react";

function Search({ search, setSearch, language }) {
  const [listening, setListening] = useState(false);
  const [hover, setHover] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [waveScale, setWaveScale] = useState(0); // 🔹 waveform animation

  const placeholders = {
    en: "Search forms...",
    te: "ఫారమ్స్ వెతకండి...",
    hi: "फॉर्म खोजें...",
  };

  const hints = {
    en: "⌨️ Press Esc to clear • Press Ctrl+M (or Cmd+M) to start voice search",
    hi: "⌨️ साफ़ करने के लिए Esc दबाएँ • वॉइस सर्च शुरू करने के लिए Ctrl+M (या Cmd+M) दबाएँ",
    te: "⌨️ క్లియర్ చేయడానికి Esc నొక్కండి • వాయిస్ సెర్చ్ ప్రారంభించడానికి Ctrl+M (లేదా Cmd+M) నొక్కండి",
  };

  const normalize = (text) =>
    text
      .toLowerCase()
      .replace(/[.,|/_:;!@#$%^&*()-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const initRecognition = (lang) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice search.");
      return null;
    }

    const recog = new SpeechRecognition();
    recog.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-US";
    recog.interimResults = true;
    recog.continuous = true;

    recog.onstart = () => setListening(true);
    recog.onend = () => {
      setListening(false);
      setWaveScale(0);
    };

    recog.onresult = (event) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += transcript + " ";
        else interimTranscript += transcript;
      }

      const text = normalize((finalTranscript + interimTranscript).trim()).replace(
        /[?.!]+$/g,
        ""
      );

      setSearch(text);

      // 🔹 Animate waveform based on interim transcript length
      if (interimTranscript) {
        setWaveScale(Math.min(interimTranscript.length / 20, 1)); // max scale 1
      } else {
        setWaveScale(0.1);
      }
    };

    return recog;
  };

  const startListening = () => {
    let recog = recognition;

    if (
      !recog ||
      recog.lang !== (language === "te" ? "te-IN" : language === "hi" ? "hi-IN" : "en-US")
    ) {
      recog = initRecognition(language);
      setRecognition(recog);
    }

    if (recog) recog.start();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSearch("");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "m") {
        e.preventDefault();
        startListening();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [recognition, language, setSearch]);

  return (
    <div style={{ textAlign: "center" }}>
      <div
        className="search-container"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          position: "relative",
          width: "100%",
          maxWidth: "400px",
          margin: "0 auto",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <input
          type="text"
          placeholder={placeholders[language] || placeholders.en}
          value={search}
          onChange={(e) => setSearch(normalize(e.target.value))}
          style={{
            flex: 1,
            paddingRight: "60px",
            border: listening ? "2px solid red" : "1px solid #ccc",
            boxShadow: listening ? "0 0 8px red" : "none",
            borderRadius: "6px",
            padding: "10px",
          }}
        />

        {search && hover && (
          <button
            onClick={() => setSearch("")}
            style={{
              position: "absolute",
              right: "40px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            ❌
          </button>
        )}

        <div
          onClick={startListening}
          style={{
            position: "absolute",
            right: "5px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: listening ? "#ffcccc" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {/* Mic Icon */}
          <span
            style={{
              fontSize: "18px",
              color: listening ? "red" : "black",
              zIndex: 2,
            }}
          >
            {listening ? "🎙️" : "🎤"}
          </span>

          {/* Animated wave circle */}
          {listening && (
            <span
              style={{
                position: "absolute",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "2px solid red",
                animation: `pulse 1s infinite`,
                transform: `scale(${1 + waveScale})`,
                opacity: 0.5,
                zIndex: 1,
              }}
            />
          )}
        </div>
      </div>

      <p style={{ fontSize: "12px", color: "#555", marginTop: "6px" }}>
        {hints[language] || hints.en}
      </p>

      {/* CSS for pulse animation */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.4); opacity: 0.2; }
          100% { transform: scale(1); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

export default Search;
