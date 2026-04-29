import { Dot } from "lucide-react";
import { TextfieldWithCta } from "../TextfieldWithCta/TextfieldWithCta";
import { useState } from "react";


export const Chat = () => {
  const [chat, setChat] = useState<string[]>([
    "I am a chat bubble from copilot",
    "I am another chat",
  ]);

  return (
    <div className="border-l border-gray-300 w-full min-w-[15.5rem] flex-1">
      <div className="flex justify-center flex-col">
        <div className="flex bg-gray-50 w-full justify-center p-2">
          <Dot className="text-green-500" /> Copilot Assistance
        </div>

        <div className="flex flex-col gap-2 p-2">
          {chat.map((message, index) => (
            <div
              key={index}
              className="bg-sky-200 w-fit rounded-2xl p-2 text-xs"
            >
              {message}
            </div>
          ))}
        </div>
      </div>

      <TextfieldWithCta
        onClick={(text) => setChat((prevState) => [...prevState, text])}
      />
    </div>
  );
};
