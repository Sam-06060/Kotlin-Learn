// Complete runCode function - Replace lines 1919-1976 in script.js with this:

async function runCode() {
    const codeEditor = document.getElementById('tutorial-code-editor');
    const outputBox = document.getElementById('code-output');
    const outputContent = document.getElementById('output-content');
    
    const code = codeEditor.value;
    
    // Simple code validation
    if (!code.trim()) {
        outputContent.innerHTML = '<p style="color: #d32f2f;">Please write some code first.</p>';
        outputBox.classList.add('active');
        return;
    }
    
    // Show loading state
    outputContent.innerHTML = '<div style="padding: 20px; text-align: center;"><div class="loading-spinner"></div><p>Compiling with Kotlin compiler...</p></div>';
    outputBox.classList.add('active');
    
    try {
        // Determine if it's Compose code or regular Kotlin
        const isComposeCode = code.includes('@Composable');
        const apiEndpoint = isComposeCode ? '/api/compile-compose' : '/api/compile';
        
        // Call compilation API
        const response = await fetch(apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                code: code,
                language: 'kotlin'
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Display compilation output
            let outputHtml = '<div style="color: #388e3c; margin-bottom: 10px; padding: 10px; background: #e8f5e9; border-radius: 4px;"><strong>✓ Compilation successful!</strong></div>';
            
            if (result.output) {
                outputHtml += `<div style="background: #f5f5f5; padding: 15px; border-radius: 4px; margin: 10px 0;"><pre style="margin: 0; white-space: pre-wrap; font-family: monospace;">${escapeHtml(result.output)}</pre></div>`;
            }
            
            if (result.memory || result.cpuTime) {
                outputHtml += `<div style="color: #757575; font-size: 0.9em; margin-top: 10px;">`;
                if (result.memory) outputHtml += `Memory: ${result.memory} KB `;
                if (result.cpuTime) outputHtml += `CPU Time: ${result.cpuTime} sec`;
                outputHtml += `</div>`;
            }
            
            outputContent.innerHTML = outputHtml;
        } else {
            // Show compilation errors
            let errorHtml = '<div style="color: #d32f2f; margin-bottom: 10px; padding: 10px; background: #ffebee; border-radius: 4px;"><strong>✗ Compilation failed</strong></div>';
            
            if (result.errors) {
                errorHtml += `<div style="background: #ffebee; padding: 15px; border-radius: 4px; margin: 10px 0;"><pre style="margin: 0; white-space: pre-wrap; font-family: monospace; color: #c62828;">${escapeHtml(result.errors)}</pre></div>`;
            }
            
            if (result.error) {
                errorHtml += `<div style="color: #d32f2f; margin-top: 10px;"><strong>Error:</strong> ${escapeHtml(result.error)}</div>`;
            }
            
            outputContent.innerHTML = errorHtml;
        }
    } catch (error) {
        console.error('Compilation error:', error);
        outputContent.innerHTML = `
            <div style="color: #d32f2f;">
                <h4 style="margin-bottom: 10px;">Compilation Failed</h4>
                <p><strong>Error:</strong> ${escapeHtml(error.message)}</p>
                <div style="margin-top: 15px; padding: 15px; background: #e3f2fd; border-radius: 4px;">
                    <strong>Setup Required:</strong>
                    <p style="margin-top: 10px;">To enable compilation, you need to:</p>
                    <ol style="margin-left: 20px; margin-top: 10px;">
                        <li>Get free JDoodle API credentials from <a href="https://www.jdoodle.com/" target="_blank">jdoodle.com</a></li>
                        <li>Add them to Vercel environment variables:
                            <ul style="margin-left: 20px; margin-top: 5px;">
                                <li><code>JDOODLE_CLIENT_ID</code></li>
                                <li><code>JDOODLE_CLIENT_SECRET</code></li>
                            </ul>
                        </li>
                        <li>Redeploy your Vercel project</li>
                    </ol>
                </div>
            </div>
        `;
    }
    
    outputBox.classList.add('active');
}

