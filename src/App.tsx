import { useState } from "react";
import Header from "./components/Header";
import TextForm from "./components/TextForm";
import StatCard from "./components/StatCard";
import getWordCount from "./utils/getWordCount";
import getSentenceCount from "./utils/getSentenceCount";
import LettersDisplay from "./components/LettersDisplay";

function App() {
  const [text, setText] = useState("");
  const [textLimit, setTextLimit] = useState<number | null>(null);

  return (
    <div className="app | grid">
      <Header />
      <h1 className="intro | heading-xl">Analyze your text in real-time.</h1>

      <TextForm
        text={text}
        textLimit={textLimit}
        onChangeText={(value) => setText(value)}
        toggleLimit={() =>
          setTextLimit((currentLimit) => (currentLimit ? null : 100))
        }
        onChangeLimit={(newLimit) => setTextLimit(newLimit)}
      />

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
    </div>
  );
}

export default App;
