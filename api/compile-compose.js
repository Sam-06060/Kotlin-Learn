/**
 * Vercel Serverless Function for Compiling Jetpack Compose Code
 * Uses JDoodle API for actual Kotlin compilation
 */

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
        const { code } = req.body;

        if (!code || typeof code !== 'string') {
            return res.status(400).json({ error: 'Code is required' });
        }

        // For Compose code, we still use JDoodle but with Compose dependencies
        // Note: JDoodle may have limitations with Compose, but it will compile Kotlin
        const compileResult = await compileComposeCode(code);

        return res.status(200).json({
            success: compileResult.success,
            output: compileResult.output || '',
            errors: compileResult.errors || '',
            warnings: compileResult.warnings || [],
            statusCode: compileResult.statusCode || 200
        });

    } catch (error) {
        console.error('Compose compilation error:', error);
        return res.status(500).json({
            success: false,
            error: error.message || 'Compilation failed',
            output: '',
            errors: error.message || 'Unknown error occurred'
        });
    }
}

/**
 * Compile Jetpack Compose code using JDoodle API
 */
async function compileComposeCode(code) {
    const JDoodleAPI = process.env.JDOODLE_CLIENT_ID;
    const JDoodleSecret = process.env.JDOODLE_CLIENT_SECRET;

    if (!JDoodleAPI || !JDoodleSecret) {
        throw new Error(
            'JDoodle API credentials not configured. ' +
            'Please set JDOODLE_CLIENT_ID and JDOODLE_CLIENT_SECRET environment variables. ' +
            'Get free credentials at https://www.jdoodle.com/'
        );
    }

    // Wrap Compose code in a simple main function for compilation testing
    // Note: Full Compose UI rendering requires Android runtime, but we can compile the code
    const wrappedCode = `
fun main() {
    // Compose code compilation test
    ${code}
    
    // Note: Full Compose rendering requires Android runtime
    // This compilation verifies syntax and basic structure
    println("Compose code compiled successfully!")
}
    `.trim();

    try {
        const response = await fetch('https://api.jdoodle.com/v1/execute', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                clientId: JDoodleAPI,
                clientSecret: JDoodleSecret,
                script: wrappedCode,
                language: 'kotlin',
                versionIndex: '3'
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

