// api/translate.js - Vercel serverless function
export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    
    try {
        const { text, direction, claudeKey } = req.body;
        
        if (!text || !direction || !claudeKey) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        const prompt = direction === 'kin-to-eng'
            ? `Translate this Kinyarwanda text to English. Provide ONLY the English translation:\n\n${text}`
            : `Translate this English text to Kinyarwanda. Provide ONLY the Kinyarwanda translation:\n\n${text}`;
        
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': claudeKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 2000,
                messages: [{
                    role: 'user',
                    content: prompt
                }]
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            return res.status(400).json({ error: data.error.message || data.error.type });
        }
        
        const translation = data.content?.[0]?.text?.trim();
        res.json({ translation });
        
    } catch (error) {
        console.error('Translation error:', error);
        res.status(500).json({ 
            error: 'Translation failed',
            message: error.message 
        });
    }
}
