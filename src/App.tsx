import Header from "./components/Header";
import TextForm from "./components/TextForm";
import TextStats from "./components/TextStats";

function App() {
  return (
    <div className="app | grid">
      <Header />
      <h1 className="intro | heading-xl">Analyze your text in real-time.</h1>
      <TextForm />
      <TextStats />
    </div>
  );
}

export default App;
