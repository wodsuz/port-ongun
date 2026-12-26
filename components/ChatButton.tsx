import { useState } from "react";
import { useRouter } from "next/router";
import { chatEnabled, openChat } from "../lib/chat";
import { textsOf } from "../lib/i18n";

// Shows nothing until the live chat setting exists.
const ChatButton = () => {
  const { chat, chatNote, chatFailed } = textsOf(useRouter().pathname);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!chatEnabled) return null;

  const handleClick = async () => {
    setLoading(true);
    setFailed(false);
    try {
      await openChat();
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        disabled={loading}
        onClick={handleClick}
        className="w-10/12 px-5 py-2 mt-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105 disabled:opacity-60"
      >
        {chat}
      </button>
      <p className="mt-1 text-xs">{chatNote}</p>
      {failed ? (
        <p role="alert" className="mt-1 text-sm">
          {chatFailed}
        </p>
      ) : null}
    </>
  );
};

export default ChatButton;
