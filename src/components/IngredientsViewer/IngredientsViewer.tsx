import { Dot, UtensilsCrossed } from "lucide-react";

interface IngredientsViewerProps {
  ingredients: string[];
}

export const IngredientsViewer = ({ ingredients }: IngredientsViewerProps) => {
  return (
    <div className="w-full max-w-xs p-5 bg-gray-100 flex flex-col gap-2">
      <div className="flex gap-2 rounded">
        <UtensilsCrossed size={16} />
        <span className="font-bold text-sm">INGREDIENTS</span>
      </div>

      <hr className="border border-gray-300" />

      <div className="flex flex-col gap-3 items-start">
        {ingredients.map((ingredient, index) => (
          <span key={index} className="flex text-start">
            <Dot /> {ingredient}
          </span>
        ))}
      </div>
    </div>
  );
};
