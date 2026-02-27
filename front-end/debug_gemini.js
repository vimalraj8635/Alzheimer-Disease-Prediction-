import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function test() {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    try {
        const result = await model.generateContent("Hello");
        console.log("Success:", await result.response.text());
    } catch (e) {
        console.log("Error Status:", e.status);
        console.log("Error Message:", e.message);
        if (e.response) {
            console.log("Response Status:", e.response.status);
            console.log("Response StatusText:", e.response.statusText);
        }
    }
}

test();
