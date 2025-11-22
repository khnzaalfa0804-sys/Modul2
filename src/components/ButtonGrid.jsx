import Button from "./Button";

export default function ButtonGrid({ onPress }) {
  const buttons = [
    "AC",
    "+/-",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "6",
    "5",
    "4",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
  ];

  return (
    <div className="grid grid-cols-4 gap-3 mt-4">
      {buttons.map((btn) => (
        <Button key={btn} label={btn} onClick={onPress} />
      ))}
    </div>
  );
}