
import { searchJobs } from "./src/tools/searchJobs.js";
const jobs = await searchJobs({
    role: "React Developer",
    location: "Berlin",
    remote: false
});

console.log("\nMatching Jobs:", jobs.length);

console.log(
    jobs.map((job) => ({
        title: job.title,
        company: job.company_name,
        location: job.location,
        tags: job.tags,
        description: (job.description || "").slice(0, 300)
    }))
);
