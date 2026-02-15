const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Uses OpenAI to find possible career portal links for a company.
 * Returns an array of { title, url, snippet }
 */
async function getCareerLinks(companyName) {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error('OPENAI_API_KEY is not set in .env file');
    }

    const prompt = `Identify the most likely official career or job portal links for the company: "${companyName}".
Return exactly 3-5 results as a JSON array. 
Each result must be an object with:
- "title": A descriptive title of the page (e.g., "Google Careers", "Working at Google")
- "url": The direct URL to the career page or jobs board.
- "snippet": A brief 1-2 sentence description of what a candidate would find on that page.

Return ONLY the JSON array. No markdown code blocks, just the raw JSON.`;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: "You are a helpful assistant that finds official corporate career links." },
                { role: "user", content: prompt }
            ],
            temperature: 0,
        });

        const content = response.choices[0].message.content.trim();
        // Handle cases where AI might wrap in markdown
        const jsonStr = content.startsWith('```json')
            ? content.replace(/```json|```/g, '').trim()
            : content;

        const links = JSON.parse(jsonStr);
        return { links: links.map(l => ({ ...l, type: 'Official' })) };
    } catch (err) {
        console.error('AI Discovery Error:', err);
        throw err;
    }
}

module.exports = { getCareerLinks };
