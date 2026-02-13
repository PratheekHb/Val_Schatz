'use client'

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ValentineWebsite() {

  const [entered, setEntered] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});
  const [openLetter, setOpenLetter] = useState(false);

  const correctPassword = "schatz";

  useEffect(() => {
    const calculateTimeLeft = () => {
      const nextYear = new Date().getFullYear() + 1;
      const difference = +new Date(`February 14, ${nextYear} 00:00:00`) - +new Date();
      let timeLeft = {};
      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!entered) {
    return (
      <div style={styles.entry}>
        <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1 }}>
          Tap to Enter Our Love Story ❤️
        </motion.h1>
        <button style={styles.button} onClick={() => setEntered(true)}>Enter 💕</button>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div style={styles.entry}>
        <h2>Private Love Portal 🔐</h2>
        <input
          type="password"
          placeholder="Enter our secret name"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          style={styles.input}
        />
        <button
          style={styles.button}
          onClick={() => {
            if (passwordInput.toLowerCase() === correctPassword) {
              setAuthenticated(true);
            } else {
              alert("Wrong password Babe 💋 Try again");
            }
          }}
        >
          Unlock ❤️
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: 1 }}
          transition={{ duration: 8 + i % 5, repeat: Infinity, delay: i * 0.4 }}
          style={{ position: "absolute", left: Math.random() * 100 + "%", fontSize: "24px", color: "#f8b4c4" }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Background Music */}
      <iframe
        width="0"
        height="0"
        src="https://www.youtube.com/embed/gdZLi9oWNZg?autoplay=1&loop=1&playlist=gdZLi9oWNZg"
        title="BTS Dynamite"
        allow="autoplay"
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <h1>Happy First Valentine’s Day Schatz ❤️</h1>
        <p>Even though we are apart this Valentine… next time we celebrate together, Bujji 💕</p>
        <p>This time no handwritten letter… but a soft copy made with love, Babe 💌</p>

        <h3>Countdown to Our Next Valentine Together ⏳</h3>
        <p>{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s</p>

        <button
          style={styles.button}
          onClick={() => {
            setOpenLetter(true);
            const audio = new Audio("https://www.fesliyanstudios.com/play-mp3/387");
            audio.play();
          }}
        >
          Open My Love Letter 💌
        </button>

        {openLetter && (
          <div style={styles.modal}>
            <div style={styles.letter}>
              <h2>To My Schatz, My Bujji, My Babe 💕</h2>
              <p>
                Distance means so little when someone means so much.
                First Valentine’s Day… and infinitely more to go ♾️❤️
                More countries 🌍, more food adventures 🍽️,
                more kisses 💋, and forever together.
              </p>
              <button style={styles.button} onClick={() => setOpenLetter(false)}>Close 💋</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #ffe4e6, #fecdd3)",
    textAlign: "center",
    padding: "40px",
    position: "relative",
    overflow: "hidden"
  },
  entry: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to bottom right, #fecdd3, #fda4af)",
    textAlign: "center"
  },
  button: {
    backgroundColor: "#f43f5e",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "12px",
    marginTop: "20px",
    cursor: "pointer"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "10px"
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  letter: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "500px"
  }
};