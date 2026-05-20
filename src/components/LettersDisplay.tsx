import { useState } from "react";
import LetterGraph from "./LetterGraph";

interface Props {
  text: string;
}

const LettersDisplay = ({ text }: Props) => {
  const densityLimit = 5;
  const [limit, setLimit] = useState<number | null>(densityLimit);

  const letters = [...text]
    .map((ch) => ch.toUpperCase())
    .filter((ch) => /[A-Z]/.test(ch.toUpperCase()));
  const letterCount = letters.length;

  const lettersMap: { [letter: string]: number } = {};

  for (const letter of letters) {
    lettersMap[letter] = (lettersMap[letter] || 0) + 1;
  }

  const densityArr = Object.entries(lettersMap);

  const visibleDensity = limit ? densityArr.slice(0, limit) : densityArr;

  // console.log("Length: ", Object.keys(lettersMap).length);
  console.log(densityArr);

  const toggleLimit = () => {
    console.log("clicked");
    setLimit((current) => (current ? null : densityLimit));
  };

  if (!letterCount) return null;

  return (
    <div className="stats__density">
      <h2 className="heading-large">Letter Density</h2>
      <div className="letter-chart">
        {visibleDensity.map((d, index) => (
          <LetterGraph
            key={index}
            totalCount={letterCount}
            letter={d[0]}
            letterCount={d[1]}
          />
        ))}
      </div>
      {densityArr.length > densityLimit && (
        <button
          className={`btn-show text-med ${limit ? "" : "expanded"}`}
          onClick={() => toggleLimit()}
        >
          See {limit ? "more" : "less"}
        </button>
      )}
    </div>
  );
};

export default LettersDisplay;
