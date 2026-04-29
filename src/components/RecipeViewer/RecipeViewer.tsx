import { Clock, Flame, Users, UtensilsCrossed } from "lucide-react";
import { SegmentedPill } from "../UI/SegmentedPill/SegmentedPill";
import { CookingDirections } from "../CookingDirections/CookingDirections";
import type { Recipe } from "../../App";
import { IngredientsViewer } from "../IngredientsViewer/IngredientsViewer";

export const RecipeViewer = ({ recipe }: { recipe?: Recipe | null }) => {
  if (!recipe) {
    return <div>Loading recipe...</div>;
  }

  const ingredientsToShow = recipe.ingredients.map(
    ({ quantity, unit, name }) => `${quantity}${unit ?? ""} ${name}`,
  );

  const cookingInstructions = recipe.steps.map(
    (step) =>
      `${step.instruction} ${step.duration_minutes ? `(${step.duration_minutes} mins)` : ""}`,
  );

  return (
    <div className="w-full h-screen flex flex-col items-start p-12 mb-8">
      <h1 className="font-bold">{recipe?.title}</h1>
      <h2 className="text-start text-sm">{recipe?.description}</h2>

      <div className="mt-3">
        <SegmentedPill
          items={[
            {
              icon: Clock,
              title: "Prep",
              description: `${recipe.prep_time_minutes} mins`,
            },
            {
              icon: Flame,
              title: "Cook",
              description: `${recipe.cook_time_minutes} mins`,
            },
            {
              icon: Users,
              title: "Servings",
              description: `${recipe.servings} people`,
            },
            { icon: UtensilsCrossed, title: "Cals", description: "450 cals" },
          ]}
        />
      </div>

      <img
        className="w-full aspect-video object-cover rounded-2xl mt-3"
        src="https://picsum.photos/1200/1300"
      />

      <div className="flex w-full mt-12 mb-12 gap-4">
        <IngredientsViewer ingredients={ingredientsToShow} />
        <CookingDirections instructions={cookingInstructions} />
      </div>
    </div>
  );
};
