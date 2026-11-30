
const userSkills = [
    "javascript",
    "react",
    "redux",
    "typescript",
    "html",
    "css"
];

export function analyzeJobMatch(job) {

    // Get job requirements
    const jobText = [
        job.title || "",
        job.description || "",
        ...(job.tags || [])
    ].join(" ").toLowerCase();

    // Find matching skills
    const matchedSkills = userSkills.filter((skill) =>
        jobText.includes(skill)
    );

    // Find missing skills
    const missingSkills = userSkills.filter((skill) =>
        !matchedSkills.includes(skill)
    );

    // Calculate match percentage
    const matchScore = Math.round(
        (matchedSkills.length / userSkills.length) * 100
    );

    return {
        jobTitle: job.title,
        company: job.company_name,
        location: job.location,
        matchScore,
        matchedSkills,
        missingSkills,
        jobUrl: job.url
    };
}
