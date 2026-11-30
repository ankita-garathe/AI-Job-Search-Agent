
async function searchJobs() {
    try {
        const response = await fetch(
            "https://www.arbeitnow.com/api/job-board-api?page=1"
        );

        const data = await response.json();

        console.log("Total Jobs:", data.data.length);

        console.log(data.data.slice(0, 5));

    } catch (error) {
        console.log("Error:", error.message);
    }
}

searchJobs();
