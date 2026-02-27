import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function test() {
    const model = genAI.getGenerativeModel({ model: "embedding-001" });
    try {
        const result = await model.embedContent("Hello");
        console.log("Success with embedding-001:", result.embedding);
    } catch (e) {
        console.log("Error with embedding-001:", e.message);
    }
}

test();
