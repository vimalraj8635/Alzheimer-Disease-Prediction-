import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = 'AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U';

async function testV1() {
    console.log("Testing API Key connection with v1 API...");
    const genAI = new GoogleGenerativeAI(API_KEY); // default is v1beta in some versions, let's check
    
    // Some versions allow passing apiVersion in the constructor options
    // But let's check if we can just use the model name gemini-1.5-flash
    
    const modelsToTest = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-1.0-pro'];
    
    for (const modelName of modelsToTest) {
        try {
            console.log(`Testing ${modelName}...`);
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

testV1();
