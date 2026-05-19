import Header from "./components/Header";

function App() {
  return (
    <div className="app | grid">
      <Header />
      <h1 className="intro | heading-xl">Analyze your text in real-time.</h1>
      <div className="text-display">Text display</div>
      <div className="text-stats">Text stats</div>
    </div>
  );
}

export default App;
