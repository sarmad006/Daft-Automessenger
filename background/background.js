chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
    if (req.action === "generateMessage") {
        generateMessage(req.userData, req.listingData)
            .then(msg => sendResponse({ message: msg }))
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }
});

async function generateMessage(user, listing) {
    const apiKey = "YOUR_API_KEY";

       const prompt = `
You are an expert assistant writing rental inquiry messages for properties in Ireland.

User Info:
- Name: ${user.firstName} ${user.lastName}
- Adults: ${user.adults}
- Pets: ${user.pets}
- Move-in Date: ${user.moveIn}
- Contact: ${user.email}, ${user.phone}

Property Info:
- Title: ${listing.title}
- Beds: ${listing.beds || 'N/A'}
- Price: ${listing.price || 'N/A'}
- Agent: ${listing.agent || ''}

Write a polite, professional, and concise message (under 120 words) that:
- Mentions the property and number of beds
- Requests lease details
- Highlights that the tenant is tidy, responsible, and has all necessary documents ready
- Sounds friendly, trustworthy, and human-written
    `;
console.log("Prompt:", prompt);

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }]
        })
    });

    const json = await res.json();
    console.log("Response:", json);
    return json.choices[0].message.content.trim();
}
