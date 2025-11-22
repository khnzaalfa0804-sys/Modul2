import { useState } from "react";
import Display from "../components/Display";
import ButtonGrid from "../components/ButtonGrid";
import { useNavigate } from "react-router-dom";

export default function CalculatorPage() {
  const [value, setValue] = useState("0");
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const navigate = useNavigate();

  const handlePress = (input) => {
    if (!isNaN(input)) {
      setValue((v) => (v === "0" ? input : v + input));
      return;
    }

    if (input === ".") {
      if (!value.includes(".")) setValue(value + ".");
      return;
    }

    if (input === "AC") {
      setValue("0");
      setPrev(null);
      setOperator(null);
      return;
    }

    if (input === "+/-") {
      setValue(String(parseFloat(value) * -1));
      return;
    }

    if (["+", "-", "*", "/"].includes(input)) {
      setPrev(value);
      setValue("0");
      setOperator(input);
      return;
    }

    if (input === "=" && operator && prev !== null) {
      const a = parseFloat(prev);
      const b = parseFloat(value);
      let result = 0;

      switch (operator) {
        case "+":
          result = a + b;
          break;
        case "-":
          result = a - b;
          break;
        case "*":
          result = a * b;
          break;
        case "/":
          result = b !== 0 ? a / b : "Err";
          break;
      }

      setValue(String(result));
      setPrev(null);
      setOperator(null);
    }
  };

  return (
    <div className="p-10 min-h-screen bg-gray-200">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-3 py-1 bg-blue-500 text-blue rounded"
      >
        Kembali
      </button>

      <div className="max-w-sm mx-auto bg-blue p-5 rounded shadow">
        <Display value={value} />
        <ButtonGrid onPress={handlePress} />
      </div>
    </div>
  );
}