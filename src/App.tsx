import logoLight from "./assets/images/logo-light-theme.svg";
import logoDark from "./assets/images/logo-dark-theme.svg";
import sunIcon from "./assets/images/icon-sun.svg";
import moonIcon from "./assets/images/icon-moon.svg";
import useTheme from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app | grid">
      <header className="header | flex">
        <a href="/">
          <img
            className="logo"
            src={theme === "dark" ? logoDark : logoLight}
            alt="Logo"
          />
        </a>
        <button onClick={() => toggleTheme()} className="theme-toggler">
          <span className="sr-only">Toggle theme</span>
          <img src={theme === "dark" ? sunIcon : moonIcon} alt="" />
        </button>
      </header>
      <h1 className="intro | heading-xl">Analyze your text in real-time.</h1>
      <div className="text-display">Text display</div>
      <div className="text-stats">Text stats</div>
    </div>
  );
}

export default App;
