import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function test() {
    // Try with v1
    console.log("Testing with apiVersion: 'v1'...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: "v1" });
    try {
        const result = await model.generateContent("Hello");
        console.log("Success with v1:", await result.response.text());
    } catch (e) {
        console.log("Error with v1:", e.message);
    }
}

test();
