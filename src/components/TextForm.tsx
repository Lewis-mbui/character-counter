import useText from "../hooks/useText";
import getWordCount from "../utils/getWordCount";
import LimitInput from "./LimitInput";
import LimitToggle from "./LimitToggle";
import SpaceToggle from "./SpaceToggle";
import TextInput from "./TextInput";

const TextForm = () => {
  const {
    state: { text, textLimit },
  } = useText();

  const totalWords = getWordCount(text);
  const readingSpeed = 230;
  const readingTime = Math.floor(totalWords / readingSpeed) || 1;

  return (
    <form className="text-form" onSubmit={(e) => e.preventDefault()} action="">
      <TextInput />
      <div className="text__extras | flex">
        <div className="text__actions | flex">
          <SpaceToggle />
          <LimitToggle />
          {textLimit !== null && <LimitInput />}
        </div>
        <p className="text-reading-time">
          Approx reading time: &lt;{readingTime} minute
          {readingTime > 1 ? "s" : ""}
        </p>
      </div>
    </form>
  );
};

export default TextForm;
