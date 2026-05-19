import { useState } from "react";
import Header from "./components/Header";
import TextForm from "./components/TextForm";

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

      <div className="text-stats">Text stats</div>
    </div>
  );
}

export default App;
