import getWordCount from "../utils/getWordCount";

interface Props {
  text: string;
  textLimit: number | null;
  toggleLimit: () => void;
  onChangeText: (value: string) => void;
  onChangeLimit: (value: number) => void;
}

const TextForm = ({
  text,
  textLimit,
  toggleLimit,
  onChangeText,
  onChangeLimit,
}: Props) => {
  const totalWords = getWordCount(text);
  const readingSpeed = 230;
  const readingTime = Math.floor(totalWords / readingSpeed) || 1;
  const hasError = textLimit !== null && text.length > textLimit;

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = e.target.value;

    const regex = /^[0-9]+$/;

    if (!newLimit.trim()) {
      onChangeLimit(0);
      return;
    }

    if (!regex.test(newLimit)) return;

    if (newLimit.length > 5) return;

    onChangeLimit(parseInt(e.target.value));
  };

  return (
    <div className="text-form">
      <div className="text-group | grid">
        <textarea
          className={`text-input | text-med ${hasError ? "error" : ""}`}
          placeholder="Start typing here...(or paste your text)"
          name=""
          id=""
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
        ></textarea>
        {hasError && (
          <p className="error-message">
            Limit reached! Your text exceeds {textLimit} chracters.
          </p>
        )}
      </div>
      <div className="text__extras | flex">
        <div className="text__actions | flex">
          <div className="action__group | flex">
            <input type="checkbox" name="" id="spaces" />
            <label htmlFor="spaces">Exclude Spaces</label>
          </div>
          <div className="action__group | flex">
            <input
              checked={textLimit === null ? false : true}
              onChange={() => toggleLimit()}
              type="checkbox"
              name=""
              id="limit"
            />
            <label htmlFor="limit">Set Character Limit</label>
          </div>
          {textLimit !== null && (
            <input
              className="limit-input"
              value={textLimit}
              onChange={handleLimitChange}
              type="text"
              inputMode="decimal"
              name=""
              id=""
            />
          )}
        </div>
        <p className="text-reading-time">
          Approx reading time: &lt;{readingTime} minute
          {readingTime > 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
};

export default TextForm;
