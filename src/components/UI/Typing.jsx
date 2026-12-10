import { useState, useEffect } from "react";

const Typing = ({ text = "", speed = 30 }) => {
  const safeText = String(text); // ✅ FIX

  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setDisplayText(safeText.slice(0, i + 1)); // use safeText
      i++;

      if (i === safeText.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [safeText, speed]);

  return <span>{displayText}</span>;
};

export default Typing;