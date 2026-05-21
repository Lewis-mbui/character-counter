import useText from "../hooks/useText";

const TextInput = () => {
  const {
    state: { text, textLimit },
    dispatch,
  } = useText();
  const hasError = textLimit !== null && text.length > textLimit;

  return (
    <div className="text-group | grid">
      <textarea
        className={`text-input | text-med ${hasError ? "error" : ""}`}
        placeholder="Start typing here...(or paste your text)"
        name=""
        id=""
        value={text}
        onChange={(e) => dispatch({ type: "SET_TEXT", value: e.target.value })}
      ></textarea>
      {hasError && (
        <p className="error-message">
          Limit reached! Your text exceeds {textLimit} chracters.
        </p>
      )}
    </div>
  );
};

export default TextInput;
