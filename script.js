async function searchInvestors() {
  const sector = document.getElementById("sector").value.trim();
  const country = document.getElementById("country").value.trim();
  const resultsDiv = document.getElementById("results");

  if (!sector || !country) {
    resultsDiv.innerHTML = "<p>Please enter both sector and country.</p>";
    return;
  }

  resultsDiv.innerHTML = "<p>Searching investors...</p>";

  const prompt = `Suggest 3 investors who invest in the ${sector} sector in ${country}.
Give one-line reasoning for each.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_GROQ_API_KEY"
        },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    const data = await response.json();
    console.log("API Response:", data);

    if (data.error) {
      resultsDiv.innerHTML = `<p>API Error: ${data.error.message}</p>`;
      return;
    }

    if (!data.choices || data.choices.length === 0) {
      resultsDiv.innerHTML = "<p>No results returned by AI.</p>";
      return;
    }

    resultsDiv.innerHTML = `<pre>${data.choices[0].message.content}</pre>`;

  } catch (error) {
    console.error("Fetch error:", error);
    resultsDiv.innerHTML = "<p>Network or fetch error.</p>";
  }
}
