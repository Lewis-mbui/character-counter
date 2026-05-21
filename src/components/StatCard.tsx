import useText from "../hooks/useText";

interface Props {
  id: string;
  value: number;
  description: string;
  color: "purple" | "orange" | "red";
  icon: string;
}

const StatCard = ({ id, value, description, color, icon }: Props) => {
  const {
    state: { excludeSpaces },
  } = useText();

  const noSpaceStr = id === "char-count" && excludeSpaces ? `(no space)` : "";

  const displayVal =
    value.toString().length < 3
      ? value.toString().padStart(2, "0")
      : value.toString();

  const colorMap: { [simpleColor: string]: string } = {
    purple: "var(--clr-blue-400)",
    orange: "var(--clr-yellow)",
    red: "var(--clr-orange-500)",
  };

  const resolvedColor = colorMap[color];

  return (
    <div
      className="stat-card"
      style={{
        backgroundColor: resolvedColor,
        backgroundImage: `url(${icon})`,
      }}
    >
      <h2 className="stat-card__title | heading-xl">{displayVal}</h2>
      <p className="text-med">
        {description}
        {` ${noSpaceStr}`}
      </p>
    </div>
  );
};

export default StatCard;
