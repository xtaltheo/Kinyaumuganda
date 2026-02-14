// api/tts.js - Vercel serverless function
export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    
    try {
        const { text, token } = req.body;
        
        if (!text || !token) {
            return res.status(400).json({ error: 'Missing text or token' });
        }
        
        const response = await fetch(
            'https://api-inference.huggingface.co/models/DigitalUmuganda/Kinyarwanda_YourTTS',
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ inputs: text })
            }
        );
        
        if (!response.ok) {
            const errorText = await response.text();
            
            if (response.status === 503) {
                return res.status(503).json({ 
                    error: 'Model loading',
                    message: 'Wait 20 seconds and try again',
                    retry: true
                });
            }
            
            return res.status(response.status).json({ 
                error: 'HF API error',
                details: errorText 
            });
        }
        
        const audioBuffer = await response.arrayBuffer();
        
        res.setHeader('Content-Type', 'audio/wav');
        res.send(Buffer.from(audioBuffer));
        
    } catch (error) {
        console.error('TTS Error:', error);
        res.status(500).json({ 
            error: 'Server error',
            message: error.message 
        });
    }
}
