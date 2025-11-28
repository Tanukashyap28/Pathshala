import React from "react";

const HighlightText = ({ text }) => {
  return (
    <span
      className="inline-block font-bold bg-gradient-to-b from-[aqua] to-pink-500 bg-clip-text text-transparent"
    >
      {text}
    </span>
  );
};

export default HighlightText;
