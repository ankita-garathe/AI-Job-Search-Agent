
import { generateWithRetry } from "../services/geminiRequest.js";
import { searchJobs } from "../tools/searchJobs.js";

const searchJobsDeclaration = {
    name: "searchJobs",
    description: "Search for jobs using a job title or keyword.",
    parametersJsonSchema: {
        type: "object",
        properties: {
            keyword: {
                type: "string",
                description: "Job title or skill to search for"
            }
        },
        required: ["keyword"]
    }
};

export async function runJobAgent(userPrompt) {

    const response = await generateWithRetry(
        userPrompt,
        {
            tools: [
                {
                    functionDeclarations: [
                        searchJobsDeclaration
                    ]
                }
            ]
        }
    );

    const functionCalls = response.functionCalls;

    if (!functionCalls || functionCalls.length === 0) {
        return response.text;
    }

    const functionResponseParts = [];
    let foundJobs = [];

    for (const call of functionCalls) {

        if (call.name === "searchJobs") {

            console.log("Calling Job Search Tool...");

            const jobs = await searchJobs(call.args.keyword);

            console.log("Jobs Found:", jobs.length);

            foundJobs = jobs;

            // Send only 10 jobs with limited fields to Gemini
            const shortJobs = jobs.slice(0, 10).map(job => ({
                title: job.title,
                company: job.company_name,
                location: job.location,
                tags: job.tags,
                url: job.url
            }));

            functionResponseParts.push({
                functionResponse: {
                    name: call.name,
                    response: {
                        result: shortJobs,
                        totalJobsFound: jobs.length
                    }
                }
            });
        }
    }

    if (functionResponseParts.length === 0) {
        return "No supported tool was called.";
    }

    const finalContents = [
        {
            role: "user",
            parts: [
                { text: userPrompt }
            ]
        },
        response.candidates[0].content,
        {
            role: "user",
            parts: functionResponseParts
        }
    ];

    try {

      const finalResponse = await generateWithRetry(
    finalContents
);

return finalResponse.text;

    

    } catch (error) {

        console.log("Gemini final response failed:", error.status);

        // Fallback: show job results even if Gemini is unavailable
        if (error.status === 503) {

            return {
                message: "Jobs found successfully, but Gemini is temporarily busy.",
                totalJobsFound: foundJobs.length,
                jobs: foundJobs.slice(0, 10).map(job => ({
                    title: job.title,
                    company: job.company_name,
                    location: job.location,
                    url: job.url
                }))
            };
        }

        throw error;
    }
}
