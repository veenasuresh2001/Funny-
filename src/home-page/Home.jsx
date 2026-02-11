import { useState } from "react";
import "./Home.css";
import loveGif from "../assets/giphy.gif";


export default function Valentine() {
  const [response, setResponse] = useState("");
  const [color, setColor] = useState("#e91e63");
  const [yesClicked, setYesClicked] = useState(false);

  const [noPos, setNoPos] = useState({ x: 300, y: 400 });
  const [noText, setNoText] = useState("No 💔");

  const noMessages = [
    "No 💔",
    "Are you sure? 😭",
    "Try again 😂",
    "Catch me if you can 😈",
    "Nope 😝",
    "Not today 😎",
    "You missed 😆",
  ];

  const moveNoButton = () => {
    const buttonWidth = 140;
    const buttonHeight = 60;

    const x = Math.random() * (window.innerWidth - buttonWidth);
    const y = Math.random() * (window.innerHeight - buttonHeight);

    setNoPos({ x, y });

    const randomMsg = noMessages[Math.floor(Math.random() * noMessages.length)];
    setNoText(randomMsg);

    setColor("#9e9e9e");
  };

  const handleYes = () => {
    setYesClicked(true);
    setColor("#e91e63");
  };

  return (
    <div className="valentine-body">
      {/* Floating hearts */}
      <div className="heart" style={{ left: "10%", animationDelay: "0s" }}></div>
      <div className="heart" style={{ left: "25%", animationDelay: "2s" }}></div>
      <div className="heart" style={{ left: "40%", animationDelay: "4s" }}></div>
      <div className="heart" style={{ left: "55%", animationDelay: "1s" }}></div>
      <div className="heart" style={{ left: "70%", animationDelay: "3s" }}></div>
      <div className="heart" style={{ left: "85%", animationDelay: "5s" }}></div>

      <div className="container">
        <div className="emoji">💝</div>
{!yesClicked && <h1>Will You Be My Valentine?</h1>}

        {/* BUTTON BOX */}
        {!yesClicked ? (
          <div className="buttons">
            <button className="yes-btn" onClick={handleYes}>
              Yes! 💕
            </button>
          </div>
        ) : (
          <div className="success-box">
            <h2>Yesss!! 😍💖</h2>
            <img src={loveGif} alt="love gif" className="gif" />

          </div>
        )}

        {response && (
          <div className="response show" style={{ color }}>
            {response}
          </div>
        )}
      </div>

      {/* NO button runs around entire page */}
      {!yesClicked && (
        <button
          className="no-btn runaway-btn"
          onMouseEnter={moveNoButton}
          onMouseDown={moveNoButton}
          style={{
            left: `${noPos.x}px`,
            top: `${noPos.y}px`,
          }}
        >
          {noText}
        </button>
      )}
    </div>
  );
}
