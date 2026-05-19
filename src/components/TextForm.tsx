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
          placeholder="Start typing here...(or paste your text)"
          name=""
          id=""
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
        ></textarea>
        {textLimit !== null && text.length > textLimit && (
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
            value={textLimit}
            onChange={handleLimitChange}
            type="text"
            inputMode="decimal"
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
