import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function test() {
    const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
    try {
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.0-pro:", await result.response.text());
    } catch (e) {
        console.log("Error with gemini-1.0-pro:", e.message);
    }
}

test();
