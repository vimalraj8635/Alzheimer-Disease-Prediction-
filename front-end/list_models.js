import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function listModels() {
    try {
        const result = await genAI.listModels();
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listModels();
