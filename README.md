# React + TypeScript + Vite

This is a React (Vite) frontend for the Recipe Companion challenge.

What’s implemented
File upload to POST /upload
Recipe parsing and rendering (title, ingredients, steps)
Initial integration with the agent state (RecipeContext)

How to run
npm install
npm run dev

Make sure the backend is running on: http://localhost:8000

Architecture

The backend exposes:

POST /upload → returns { threadId, runId, state }
POST /copilotkit → AG-UI endpoint for agent interaction

The frontend:

Stores threadId and state from /upload
Uses that state to render the recipe
Attempts to connect to the agent via CopilotKit (useCoAgent)

Built an internal component library for the individual componment parts to make it easier to build.

Known Issues / Limitations

The main challenge I encountered was integrating the frontend with the agent layer. The UI layer itself was the simplist part for me to implement. While the backend itself worked well, the integration path is unclear and mixes agui and CopilotKit concepts without defining a single, complete frontend approach. The README references CopilotKit (useCoAgent, CopilotRuntime, HttpAgent), but the example provided does not align cleanly with a standard React setup, and there’s no end to end working example showing how the agent should be wired. This made it ambiguous as to whether the frontend should use CopilotKit as the runtime or call the agui endpoint directly. 

As a result, a significant amount of time was spent exploring multiple integration paths rather than focusing on building the UI and user experience. Additionally, development was impacted by the LLM minute quota limits (Gemini), which interrupted further development and made it difficult to fully complete the chat driven functionality.

Given more time, I would've implemented error handling and animations etc.
