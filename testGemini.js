
import { ai } from "./config/gemini.js";

async function testGemini() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: "Say Hello in one sentence."
        });

        console.log(response.text);

    } catch (error) {
        console.log("Gemini Error:", error.message);
    }
}

testGemini();
