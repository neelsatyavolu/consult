import { describe, expect, it } from "vitest";
import { listAgents } from "../src/agents.js";
import type { Runner } from "../src/types.js";

const fakeRun = (models: { stdout: string; code: number }): Runner => async (_command, args) =>
  args[0] === "models" ? { ...models, stderr: "" } : { stdout: "1.6.6\n", stderr: "", code: 0 };
const agyInfo = async (run: Runner) => (await listAgents(run)).find((a) => a.agent === "agy");

describe("listAgents", () => {
  it("lists agy's model ids from `agy models`", async () => {
    const stdout = "Fetching available models...\ngemini-4-neon-high\tGemini Neon (High)\ngemini-pro-orchestrator\tOrchestrator (Carbon)\n";
    expect(await agyInfo(fakeRun({ stdout, code: 0 }))).toEqual({
      agent: "agy",
      installed: true,
      version: "1.6.6",
      models: ["gemini-4-neon-high", "gemini-pro-orchestrator"],
    });
  });

  it("still reports agy as installed when its models can't be listed", async () => {
    expect(await agyInfo(fakeRun({ stdout: "", code: 1 }))).toEqual({ agent: "agy", installed: true, version: "1.6.6" });
  });
});
