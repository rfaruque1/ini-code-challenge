/* eslint-disable react-hooks/exhaustive-deps */
import { useCoAgent } from "@copilotkit/react-core";
import { Chat } from "../Chat/Chat";
import { RecipeViewer } from "../RecipeViewer/RecipeViewer";
import type { RecipeContext } from "../../App";
import { useEffect } from "react";

export const CookingApp = ({
  initialState,
}: {
  initialState: RecipeContext;
}) => {
  const { state, setState } = useCoAgent({
    name: "recipe_agent",
    initialState,
  });

  useEffect(() => {
    setState(initialState);
  }, [initialState]);

  console.log("state: ", state);

  return (
    <div className="flex">
      <RecipeViewer recipe={state.recipe} />
      <Chat />
    </div>
  );
};
