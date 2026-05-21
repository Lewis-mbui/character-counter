import useText from "../hooks/useText";

const LimitToggle = () => {
  const {
    state: { textLimit },
    dispatch,
  } = useText();

  return (
    <div className="action__group | flex">
      <input
        checked={textLimit === null ? false : true}
        onChange={() => {
          dispatch({ type: "TOGGLE_LIMIT" });
        }}
        type="checkbox"
        name=""
        id="limit"
      />
      <label htmlFor="limit">Set Character Limit</label>
    </div>
  );
};

export default LimitToggle;
