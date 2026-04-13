import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = 'AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U';
const genAI = new GoogleGenerativeAI(API_KEY);

async function testConnection() {
    const modelsToTest = [
        'models/gemini-flash-latest',
        'models/gemini-2.0-flash',
        'models/gemini-2.5-flash',
        'models/gemini-pro-latest'
    ];
    
    console.log("Testing API Key connection with latest aliases...");
    
    for (const modelName of modelsToTest) {
        try {
            console.log(`Testing model: ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hi");
            const response = await result.response;
            console.log(`✅ ${modelName} SUCCESS: ${response.text().substring(0, 20)}...`);
            return; 
        } catch (error) {
            console.log(`❌ ${modelName} FAILED: ${error.message.substring(0, 100)}...`);
        }
    }
}

testConnection();
