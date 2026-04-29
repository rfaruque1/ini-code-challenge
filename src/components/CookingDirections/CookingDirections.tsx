import { Play } from "lucide-react";

interface CookingDirectionsProps {
  instructions: string[];
}

export const CookingDirections = ({ instructions }: CookingDirectionsProps) => {
  return (
    <div className="grow">
      <div className="flex gap-2 items-center">
        <Play />
        <h2 className="font-bold">Cooking instructions</h2>

        <hr className="max-w-full border border-gray-300 flex-1" />
      </div>

      <div className="flex flex-col gap-3 mt-4">
        {instructions.map((instruction, index) => (
          <div key={index} className="flex gap-4 items-center">
            <div className="p-3 rounded-full border border-black w-6 h-6 flex items-center justify-center">
              {index + 1}
            </div>
            <div className="text-black text-sm text-start">{instruction}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
