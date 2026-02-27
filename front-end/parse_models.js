import fs from 'fs';

try {
    const content = fs.readFileSync('models.json', 'utf16le');
    // Remove BOM if present
    const jsonString = content.charCodeAt(0) === 0xFEFF ? content.slice(1) : content;
    const data = JSON.parse(jsonString);
    const models = data.models.map(m => m.name);
    console.log("Available Models:", JSON.stringify(models, null, 2));
} catch (e) {
    console.error("Error:", e.message);
}
