import fs from 'fs';
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = 'AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U';
const genAI = new GoogleGenerativeAI(API_KEY);

async function testModel(modelName) {
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hi");
        const response = await result.response;
        return { success: true, text: response.text() };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function run() {
    const models = fs.readFileSync('available_models.txt', 'utf8').split('\n').filter(m => m.trim());
    console.log(`Starting exhaustive search on ${models.length} models...`);
    
    for (const name of models) {
        process.stdout.write(`Testing ${name}... `);
        const res = await testModel(name);
        if (res.success) {
            console.log("✅ SUCCESS!");
            console.log(`\n\n🎯 WORKING MODEL FOUND: ${name}`);
            process.exit(0);
        } else {
            console.log(`❌ FAILED (${res.error.substring(0, 30)})`);
        }
    }
    console.log("\nNo working models found.");
}

run();
