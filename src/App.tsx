import useTheme from "./hooks/useTheme";

function App() {
  const { toggleTheme, theme } = useTheme();

  return (
    <>
      <button onClick={() => toggleTheme()}>
        {theme === "light" ? "Dark" : "Light"}
      </button>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil optio
        sint et ab, nemo debitis quas? Laborum dolore necessitatibus odit
        sapiente maiores quas, cupiditate, ea quis totam minima reiciendis
        dolores dolor praesentium, vitae qui. Blanditiis molestias sunt
        officiis, laborum id culpa eveniet eius error facere pariatur sequi
        quisquam provident dolor.
      </p>
    </>
  );
}

export default App;
