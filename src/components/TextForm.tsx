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
  return (
    <div className="text-display">
      <div className="text-group">
        <textarea
          placeholder="Start typing here...(or paste your text)"
          name=""
          id=""
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
        ></textarea>
        {textLimit && text.length > textLimit && (
          <p className="error-message">Limit reached</p>
        )}
      </div>
      <div className="text__actions">
        <div className="action__group">
          <input type="checkbox" name="" id="spaces" />
          <label htmlFor="spaces">Exclude Spaces</label>
        </div>
        <div className="action__group">
          <input
            onChange={() => toggleLimit()}
            type="checkbox"
            name=""
            id="limit"
          />
          <label htmlFor="limit">Set Character Limit</label>
        </div>
        {textLimit && (
          <input
            value={textLimit}
            onChange={(e) => onChangeLimit(parseInt(e.target.value))}
            type="text"
            name=""
            id=""
          />
        )}
      </div>
      <p>Approx reading time: &lt;1 minute</p>
    </div>
  );
};

export default TextForm;
