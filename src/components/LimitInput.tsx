import useText from "../hooks/useText";

const LimitInput = () => {
  const {
    state: { textLimit },
    dispatch,
  } = useText();

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = e.target.value;

    const regex = /^[0-9]+$/;

    if (!newLimit.trim()) {
      dispatch({ type: "SET_LIMIT", newLimit: 0 });
      return;
    }

    if (!regex.test(newLimit)) return;

    if (newLimit.length > 5) return;

    dispatch({ type: "SET_LIMIT", newLimit: parseInt(e.target.value) });
  };

  return (
    <input
      className="limit-input"
      value={textLimit?.toString()}
      onChange={handleLimitChange}
      type="text"
      inputMode="decimal"
      name=""
      id=""
    />
  );
};

export default LimitInput;
