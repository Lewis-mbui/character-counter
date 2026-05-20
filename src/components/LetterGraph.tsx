interface Props {
  letter: string;
  totalCount: number;
  letterCount: number;
}

const LetterGraph = ({ letter, totalCount, letterCount }: Props) => {
  const percentage = ((letterCount / totalCount) * 100).toFixed(2);

  return (
    <div className="letter-graph">
      <p>{letter}</p>
      <div className="bar-container">
        <div className="bar" style={{ width: `${percentage}%` }}></div>
      </div>
      <p>{`${letterCount} (${percentage}%)`}</p>
    </div>
  );
};

export default LetterGraph;
