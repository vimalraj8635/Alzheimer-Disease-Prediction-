import fs from 'fs';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function testModel(modelName) {
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hi");
        await result.response;
        return { name: modelName, success: true };
    } catch (error) {
        return { name: modelName, success: false, error: error.message };
    }
}

async function run() {
    try {
        const content = fs.readFileSync('models.json', 'utf16le');
        const jsonString = content.charCodeAt(0) === 0xFEFF ? content.slice(1) : content;
        const data = JSON.parse(jsonString);

        const generativeModels = data.models
            .filter(m => m.supportedGenerationMethods.includes('generateContent'))
            .map(m => m.name.replace('models/', ''));

        console.log(`Found ${generativeModels.length} generative models. Testing...`);

        for (const name of generativeModels) {
            process.stdout.write(`Testing ${name}... `);
            const res = await testModel(name);
            if (res.success) {
                console.log("SUCCESS ✅");
                console.log(`\n>>> FOUND WORKING MODEL: ${name}`);
                break;
            } else {
                console.log(`FAILED ❌ (${res.error.substring(0, 50)}...)`);
            }
        }
    } catch (e) {
        console.error("Error:", e.message);
    }
}

run();
