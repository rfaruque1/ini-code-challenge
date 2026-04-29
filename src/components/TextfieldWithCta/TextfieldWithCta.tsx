import { useState } from "react";
import { Button } from "../UI/Button/Button";

interface TextfieldWithCtaProps {
  onClick: (value: string) => void;
}

export const TextfieldWithCta = ({ onClick }: TextfieldWithCtaProps) => {
  const [value, setValue] = useState<string>("");

  const handleOnClick = () => {
    onClick(value);
    setValue("");
  };

  return (
    <div className="p-2">
      <input
        className="w-full border border-blue-500 rounded-xl p-2"
        placeholder="Type here"
        onChange={({ target: { value } }) => setValue(value)}
        value={value}
      />
      <Button label="Send" onClick={handleOnClick} />
    </div>
  );
};
