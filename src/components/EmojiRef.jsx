import twemoji from "twemoji";
import { useEffect, useRef } from "react";

function EmojiRef({ emoji, className }) {
  const emojiRef = useRef(null);
  useEffect(() => {
    if (emojiRef.current) {
      emojiRef.current.innerHTML = twemoji.parse(emoji);
    }
  }, [emoji]);
  return (
    <span className={className} ref={emojiRef}>
      {emoji}
    </span>
  );
}

export default EmojiRef;
