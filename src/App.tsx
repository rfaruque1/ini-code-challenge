import { useState } from "react";
import "./App.css";
import { Chat } from "./components/Chat/Chat";
import { RecipeViewer } from "./components/RecipeViewer/RecipeViewer";
import { Upload } from "./components/Upload/Upload";
import { CopilotKit } from "@copilotkit/react-core";
import { CookingApp } from "./components/CookingApp/CookingApp";
import { CopilotKitProvider } from "@copilotkit/react-core/v2";

export interface Recipe {
  title: string;
  description: string | null;
  servings: number;
  original_servings: number | null;
  prep_time_minutes: number | null;
  cook_time_minutes: number | null;
  difficulty: "easy" | "medium" | "hard";
  cuisine: string | null;
  dietary_tags: string[];
  ingredients: Ingredient[];
  steps: RecipeStep[];
  source_text: string | null;
}

export interface Ingredient {
  name: string;
  quantity: number | null;
  unit: string | null;
  preparation: string | null;
  category: "produce" | "protein" | "dairy" | "pantry" | "spice" | "other";
  substitutes: string[];
}

export interface RecipeStep {
  step_number: number;
  instruction: string;
  duration_minutes: number | null;
  timer_label: string | null;
  requires_attention: boolean;
  tips: string[];
}

export interface RecipeContext {
  document_text: string | null;
  recipe: Recipe | null;
  current_step: number;
  scaled_servings: number | null;
  checked_ingredients: string[];
  cooking_started: boolean;
}

interface UploadRecipeResponse {
  threadId: string;
  runId: string;
  state: RecipeContext;
}

function App() {
  const [file, setFile] = useState<File | undefined>(undefined);
  const [session, setSession] = useState<UploadRecipeResponse | null>(null);

  const uploadRecipe = async () => {
    const formData = new FormData();

    if (!file) {
      throw new Error("No file selected for upload");
    }

    formData.append("file", file);

    const res = await fetch("http://localhost:8000/upload", {
      method: "POST",
      body: formData,
    });

    const data: UploadRecipeResponse = await res.json();

    return data;
  };

  const handleOnSelectFile = async () => {
    const response = await uploadRecipe();
    console.log("RESPONSE MATE: ", response);

    setSession(response);
  };

  if (!session?.threadId) {
    return (
      <div className="flex">
        <Upload onFileSelect={setFile} onUpload={handleOnSelectFile} />
      </div>
    );
  }

  return (
    <CopilotKit
      runtimeUrl="http://localhost:8000/copilotkit"
    >
      <CookingApp initialState={session.state} />
    </CopilotKit>
  );
}

export default App;
