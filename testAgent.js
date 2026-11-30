import { runJobAgent } from "./src/agents/jobAgent.js";

async function main() {

    const response = await runJobAgent(
        "Find React frontend developer jobs"
    );

    console.log("\n===== JOB SEARCH AGENT =====\n");

    console.log(
        typeof response === "string"
            ? response
            : JSON.stringify(response, null, 2)
    );
}

main();