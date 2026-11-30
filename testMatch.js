
import { searchJobs } from "./src/tools/searchJobs.js";

import { analyzeJobMatch } from "./src/services/jobMatching.js";

async function runJobAgent() {

    const jobs = await searchJobs("React");

    console.log("Total Jobs Found:", jobs.length);

    const analyzedJobs = jobs.map((job) =>
        analyzeJobMatch(job)
    );

    // Sort jobs by match score
    analyzedJobs.sort((a, b) =>
        b.matchScore - a.matchScore
    );

    console.log("\nAI Job Matching Results:");

    console.log(JSON.stringify(analyzedJobs, null, 2));
}

runJobAgent();
