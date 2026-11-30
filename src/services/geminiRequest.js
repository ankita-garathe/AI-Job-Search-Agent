
import { ai } from "../../config/gemini.js";

const MODEL = "gemini-3.5-flash-lite";

export async function generateWithRetry(contents, config = {}) {

    for (let attempt = 1; attempt <= 3; attempt++) {

        try {
            console.log(`Gemini API Attempt: ${attempt}`);

            const response = await ai.models.generateContent({
                model: MODEL,
                contents: contents,
                config: config
            });

            return response;

        } catch (error) {

            if (error.status === 503 && attempt < 3) {

                console.log("Gemini busy. Retrying...");

                await new Promise(resolve =>
                    setTimeout(resolve, attempt * 3000)
                );

            } else {
                throw error;
            }
        }
    }
}
