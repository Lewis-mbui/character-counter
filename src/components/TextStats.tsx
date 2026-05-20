import StatCard from "./StatCard";
import useText from "../hooks/useText";
import getWordCount from "../utils/getWordCount";
import getSentenceCount from "../utils/getSentenceCount";
import LettersDisplay from "./LettersDisplay";

const TextStats = () => {
  const {
    state: { text },
  } = useText();

  return (
    <div className="text-stats">
      <div className="stats__cards | grid">
        <StatCard
          value={text.length}
          description="Total Characters"
          icon="/images/pattern-character-count.svg"
          color="purple"
        />
        <StatCard
          value={getWordCount(text)}
          description="Word Count"
          icon="/images/pattern-word-count.svg"
          color="orange"
        />
        <StatCard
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
