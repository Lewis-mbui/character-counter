import { useState } from "react";
import Header from "./components/Header";

function App() {
  const [text, setText] = useState("");
  const [textLimit, setTextLimit] = useState<number | null>(null);

  return (
    <div className="app | grid">
      <Header />
      <h1 className="intro | heading-xl">Analyze your text in real-time.</h1>

      <div className="text-display">
        <div className="text-group">
          <textarea
            placeholder="Start typing here...(or paste your text)"
            name=""
            id=""
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
          {textLimit && text.length > textLimit && (
            <p className="error-message">Limit reached</p>
          )}
        </div>
        <div className="text__actions">
          <div className="action__group">
            <input type="checkbox" name="" id="spaces" />
            <label htmlFor="spaces">Exclude Spaces</label>
          </div>
          <div className="action__group">
            <input
              onChange={() =>
                setTextLimit((currentLimit) => (currentLimit ? null : 100))
              }
              type="checkbox"
              name=""
              id="limit"
            />
            <label htmlFor="limit">Set Character Limit</label>
          </div>
          {textLimit && (
            <input
              value={textLimit}
              onChange={(e) => setTextLimit(parseInt(e.target.value))}
              type="text"
              name=""
              id=""
            />
          )}
        </div>
        <p>Approx reading time: &lt;1 minute</p>
      </div>

      <div className="text-stats">Text stats</div>
    </div>
  );
}

export default App;
