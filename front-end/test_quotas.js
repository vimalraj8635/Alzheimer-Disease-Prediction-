import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

async function testModel(modelName) {
    process.stdout.write(`Testing ${modelName}... `);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hi");
        await result.response;
        console.log("SUCCESS");
        return true;
    } catch (error) {
        console.log(`FAILED: ${error.message}`);
        return false;
    }
}

async function runTests() {
    const modelsToTest = [
        'gemini-2.0-flash-lite',
        'gemini-2.0-flash-001',
        'gemini-1.5-flash',
        'gemini-1.5-flash-8b',
        'gemini-1.5-pro'
    ];

    for (const model of modelsToTest) {
        if (await testModel(model)) {
            console.log(`\n>>> RECOMMENDED MODEL: ${model}`);
            break;
        }
    }
}

runTests();
