/**
 * Vercel Serverless Function for Compiling Kotlin Code
 * Uses JDoodle API for actual Kotlin compilation
 */

export default async function handler(req, res) {
    // Set CORS headers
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
        const { code, language = 'kotlin' } = req.body;

        if (!code || typeof code !== 'string') {
            return res.status(400).json({ error: 'Code is required' });
        }

        // Use JDoodle API for actual Kotlin compilation
        const compileResult = await compileKotlinCode(code);

        return res.status(200).json({
            success: compileResult.success,
            output: compileResult.output || '',
            errors: compileResult.errors || '',
            warnings: compileResult.warnings || [],
            statusCode: compileResult.statusCode || 200
        });

    } catch (error) {
        console.error('Compilation error:', error);
        return res.status(500).json({
            success: false,
            error: error.message || 'Compilation failed',
            output: '',
            errors: error.message || 'Unknown error occurred'
        });
    }
}

/**
 * Compile Kotlin code using JDoodle API (free tier: 200 requests/day)
 */
async function compileKotlinCode(code) {
    const JDoodleAPI = process.env.JDOODLE_CLIENT_ID;
    const JDoodleSecret = process.env.JDOODLE_CLIENT_SECRET;

    if (!JDoodleAPI || !JDoodleSecret) {
        throw new Error(
            'JDoodle API credentials not configured. ' +
            'Please set JDOODLE_CLIENT_ID and JDOODLE_CLIENT_SECRET environment variables. ' +
            'Get free credentials at https://www.jdoodle.com/'
        );
    }

    try {
        const response = await fetch('https://api.jdoodle.com/v1/execute', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                clientId: JDoodleAPI,
                clientSecret: JDoodleSecret,
                script: code,
                language: 'kotlin',
                versionIndex: '3' // Kotlin version index
            })
        });

        if (!response.ok) {
            throw new Error(`JDoodle API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        return {
            success: data.statusCode === 200,
            output: data.output || '',
            errors: data.error || '',
            warnings: [],
            statusCode: data.statusCode || 200,
            memory: data.memory || null,
            cpuTime: data.cpuTime || null
        };
    } catch (error) {
        throw new Error(`JDoodle API error: ${error.message}`);
    }
}

