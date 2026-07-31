import { createDeltaEngine } from "delta-agents";

const agent = await createDeltaEngine({
    apiKey: "process.env.OPENAI_API_KEY",
    models: [{ name: "fast", model: "gpt-4o-mini", default: true }],
});

export default agent;
