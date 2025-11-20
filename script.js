document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the form from submitting normally

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // ------------------------------------------------------------------
    // CORE VULNERABILITY: String Concatenation of user input into a query.
    // This is what makes a system vulnerable to SQL Injection.
    // ------------------------------------------------------------------
    const vulnerableQuery = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "';";

    // Display the generated query in the console (for project demonstration)
    console.log("--- SIMULATED BACKEND PROCESS ---");
    console.warn("WARNING: This query uses string concatenation, demonstrating a conceptual SQL Injection vulnerability.");
    console.log("Username Input:", username);
    console.log("Password Input:", password);
    console.error("Generated Insecure Query:", vulnerableQuery);
    console.log("------------------------------------");

    const outputDiv = document.getElementById('output');
    
    // Simple message for the UI
    outputDiv.innerHTML = `
        <p class="font-bold mb-2">System Message:</p>
        <p class="text-blue-700">Login attempt processed.</p>
        <p class="mt-2 text-xs text-gray-500">The full generated query has been logged to the console for review.</p>
    `;
});
