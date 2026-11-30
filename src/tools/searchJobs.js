
export async function searchJobs({
    role,
    location,
    remote
}) {
    try {
        const url =
            "https://www.arbeitnow.com/api/job-board-api?page=1";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }

        const result = await response.json();

        console.log("Total API Jobs:", result.data.length);

    // Step 1: Filter by role


// Step 1: Filter by role

let filteredJobs = result.data.filter((job) => {

    const jobTitle = (job.title || "").toLowerCase();
    const jobDescription = (job.description || "").toLowerCase();
    const jobTags = (job.tags || []).join(" ").toLowerCase();

    const jobText = `${jobTitle} ${jobDescription} ${jobTags}`;

    // Check React skill
    const hasReact = jobText.includes("react");

    // Check relevant developer job titles
    const isDeveloperRole =
        jobTitle.includes("frontend") ||
        jobTitle.includes("front-end") ||
        jobTitle.includes("fullstack") ||
        jobTitle.includes("full-stack") ||
        jobTitle.includes("software developer") ||
        jobTitle.includes("web developer") ||
        jobTitle.includes("react developer");

    // Exclude irrelevant roles
    const isExcludedRole =
        jobTitle.includes("security") ||
        jobTitle.includes("manager") ||
        jobTitle.includes("sales");

    return hasReact && isDeveloperRole && !isExcludedRole;
});

    // Check whether job requires React

        // Step 2: Filter by location
        if (location) {
            filteredJobs = filteredJobs.filter((job) =>
                (job.location || "")
                    .toLowerCase()
                    .includes(location.toLowerCase())
            );
        }

        // Step 3: Filter by remote preference
        if (remote === true) {
            filteredJobs = filteredJobs.filter((job) =>
                job.remote === true
            );
        }

        console.log("Filtered Jobs:", filteredJobs.length);

        return filteredJobs;

    } catch (error) {
        console.log("Job Search Error:", error.message);
        return [];
    }
}
