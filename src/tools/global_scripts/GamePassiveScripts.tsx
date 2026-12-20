import { useEffect } from "react";

export const GamePassiveScripts = () => {
  useEffect(() => {
    const handleAction = (e: Event) => {
      if (e.type === "contextmenu") e.preventDefault();
    };

    window.addEventListener("contextmenu", handleAction);

    return () => {
      window.removeEventListener("contextmenu", handleAction);
    };
  }, []);

  return null;
};
