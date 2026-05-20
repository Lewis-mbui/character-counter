import { useContext } from "react";
import { TextContext } from "../contexts/TextProvider";

const useText = () => {
  const ctx = useContext(TextContext);

  if (!ctx) throw Error("No context value provided for text");

  return ctx;
};

export default useText;
