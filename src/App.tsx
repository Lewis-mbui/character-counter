import { useState } from "react";
import Header from "./components/Header";
import TextForm from "./components/TextForm";
import StatCard from "./components/StatCard";
import charactersIcon from "./assets/images/pattern-character-count.svg";
import wordsIcon from "./assets/images/pattern-word-count.svg";
import sentencesIcon from "./assets/images/pattern-sentence-count.svg";
import getWordCount from "./utils/getWordCount";
import getSentenceCount from "./utils/getSentenceCount";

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
        <StatCard
          value={text.length}
          description="Total Characters"
          icon={charactersIcon}
          color="purple"
        />
        <StatCard
          value={getWordCount(text)}
          description="Word Count"
          icon={wordsIcon}
          color="orange"
        />
        <StatCard
          value={getSentenceCount(text)}
          description="Sentence Count"
          icon={sentencesIcon}
          color="red"
        />
      </div>
    </div>
  );
}

export default App;
