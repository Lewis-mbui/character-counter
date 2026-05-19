import logoLight from "../assets/images/logo-light-theme.svg";
import logoDark from "../assets/images/logo-dark-theme.svg";
import sunIcon from "../assets/images/icon-sun.svg";
import moonIcon from "../assets/images/icon-moon.svg";
import useTheme from "../hooks/useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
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
  );
};

export default Header;
