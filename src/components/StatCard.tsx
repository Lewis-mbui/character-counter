interface Props {
  value: number;
  description: string;
  color: "purple" | "orange" | "red";
  icon: string;
}

const StatCard = ({ value, description, color, icon }: Props) => {
  return (
    <div>
      <h2 className="heading-xl">{value}</h2>
      <p>{description}</p>
    </div>
  );
};

export default StatCard;
