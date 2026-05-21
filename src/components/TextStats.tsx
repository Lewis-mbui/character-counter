import StatCard from "./StatCard";
import useText from "../hooks/useText";
import getWordCount from "../utils/getWordCount";
import getSentenceCount from "../utils/getSentenceCount";
import LettersDisplay from "./LettersDisplay";

const TextStats = () => {
  const {
    state: { text, excludeSpaces },
  } = useText();

  const charactersCount = excludeSpaces
    ? [...text.trim()].filter((ch) => ch !== " ").length
    : text.length;

  return (
    <div className="text-stats">
      <div className="stats__cards | grid">
        <StatCard
          id="char-count"
          value={charactersCount}
          description="Total Characters"
          icon="/images/pattern-character-count.svg"
          color="purple"
        />
        <StatCard
          id="word-count"
          value={getWordCount(text)}
          description="Word Count"
          icon="/images/pattern-word-count.svg"
          color="orange"
        />
        <StatCard
          id="sent-count"
          value={getSentenceCount(text)}
          description="Sentence Count"
          icon="/images/pattern-sentence-count.svg"
          color="red"
        />
      </div>
      <LettersDisplay text={text} />
    </div>
  );
};

export default TextStats;
