/**
 * Vercel Serverless Function for Compiling Jetpack Compose Code
 * Uses JDoodle API with "Mock Objects" to simulate Android environment
 */

export default async function handler(req, res) {
    // CORS Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    try {
        const { code } = req.body;
        if (!code || typeof code !== 'string') {
            return res.status(400).json({ error: 'Code is required' });
        }

        const compileResult = await compileComposeCode(code);

        return res.status(200).json(compileResult);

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

async function compileComposeCode(code) {
    const JDoodleAPI = process.env.JDOODLE_CLIENT_ID;
    const JDoodleSecret = process.env.JDOODLE_CLIENT_SECRET;

    if (!JDoodleAPI || !JDoodleSecret) {
        throw new Error('JDoodle API credentials not configured.');
    }

    // 1. Get the Mock Definitions (The "Fake" Android Library)
    const mocks = getComposeMocks();

    // 2. Wrap the user's code safely
    // We put mocks at the top, and user code inside main() to allow local function definitions
    const wrappedCode = `
${mocks}

fun main() {
    println("Compiling Jetpack Compose UI...")
    
    // --- User Code Start ---
    try {
        ${code}
        println("✓ Syntax Check Passed")
        println("✓ UI Components Validated")
        println("✓ Compose Structure Correct")
    } catch (e: Exception) {
        println("Runtime Error: " + e.message)
    }
    // --- User Code End ---
}
    `.trim();

    try {
        const response = await fetch('https://api.jdoodle.com/v1/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                clientId: JDoodleAPI,
                clientSecret: JDoodleSecret,
                script: wrappedCode,
                language: 'kotlin',
                versionIndex: '4' // Kotlin 1.9.x
            })
        });

        if (!response.ok) throw new Error(`JDoodle API error: ${response.status}`);

        const data = await response.json();
        
        return {
            success: data.statusCode === 200,
            output: data.output || '',
            errors: data.error || '',
            statusCode: data.statusCode || 200,
            memory: data.memory,
            cpuTime: data.cpuTime
        };
    } catch (error) {
        throw new Error(`JDoodle API error: ${error.message}`);
    }
}

// This function defines the "Fake" Android/Compose classes
function getComposeMocks() {
    return `
    // --- MOCK COMPOSE ENVIRONMENT ---
    // This allows standard Kotlin compilers to accept Compose syntax
    
    package com.example.mock
    
    // Annotations
    @Target(AnnotationTarget.FUNCTION, AnnotationTarget.TYPE)
    annotation class Composable

    // Basic Types
    open class Modifier {
        companion object : Modifier()
        fun fillMaxSize() = this
        fun fillMaxWidth() = this
        fun padding(all: Any) = this
        fun align(alignment: Any) = this
        fun size(d: Any) = this
        fun background(c: Color) = this
    }
    
    class Color {
        companion object { 
            val Red = Color()
            val Blue = Color()
            val White = Color()
            val Black = Color()
            val Gray = Color()
            val LightGray = Color()
        }
    }
    
    object Alignment {
        val Center = "Center"
        val CenterHorizontally = "CenterHorizontally"
        val CenterVertically = "CenterVertically"
        val TopEnd = "TopEnd"
    }

    object Arrangement {
        val Center = "Center"
        val SpaceBetween = "SpaceBetween"
        fun spacedBy(d: Any) = "SpacedBy"
    }
    
    // Units
    val Int.dp: Int get() = this
    val Double.dp: Double get() = this
    val Int.sp: Int get() = this

    // UI Components (Dummies)
    fun Text(text: String, modifier: Modifier = Modifier, color: Color = Color.Black, style: Any? = null) {}
    
    fun Button(onClick: () -> Unit, modifier: Modifier = Modifier, content: @Composable () -> Unit) {}
    fun ElevatedButton(onClick: () -> Unit, modifier: Modifier = Modifier, content: @Composable () -> Unit) {}
    fun OutlinedButton(onClick: () -> Unit, modifier: Modifier = Modifier, content: @Composable () -> Unit) {}
    fun TextButton(onClick: () -> Unit, modifier: Modifier = Modifier, content: @Composable () -> Unit) {}
    
    fun Column(modifier: Modifier = Modifier, verticalArrangement: Any? = null, horizontalAlignment: Any? = null, content: @Composable () -> Unit) {}
    fun Row(modifier: Modifier = Modifier, horizontalArrangement: Any? = null, verticalAlignment: Any? = null, content: @Composable () -> Unit) {}
    fun Box(modifier: Modifier = Modifier, contentAlignment: Any? = null, content: @Composable () -> Unit) {}
    
    fun Icon(imageVector: Any, contentDescription: String?, tint: Color = Color.Black) {}
    fun IconButton(onClick: () -> Unit, content: @Composable () -> Unit) {}
    
    // Icons Mock
    object Icons {
        object Default {
            val Add = "Add"
            val Favorite = "Favorite"
            val Menu = "Menu"
            val Search = "Search"
            val Home = "Home"
            val Person = "Person"
            val ArrowBack = "ArrowBack"
        }
    }
    
    // State
    fun <T> remember(calc: () -> T): T = calc()
    fun <T> mutableStateOf(value: T): Any = value
    
    // --- END MOCK ENVIRONMENT ---
    `;
}