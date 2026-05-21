import useText from "../hooks/useText";

const SpaceToggle = () => {
  const {
    state: { excludeSpaces },
    dispatch,
  } = useText();

  return (
    <div className="action__group | flex">
      <input
        checked={excludeSpaces ? true : false}
        type="checkbox"
        name=""
        id="spaces"
        onChange={() => dispatch({ type: "TOGGLE_SPACES" })}
      />
      <label htmlFor="spaces">Exclude Spaces</label>
    </div>
  );
};

export default SpaceToggle;
