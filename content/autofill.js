// SCRAPE LISTING DATA
function scrapeDaftListing() {
    const agentPanel = document.querySelector('div[data-testid="contact-panel"]');
    let agent = '';
    if (agentPanel) {
        const agentP = agentPanel.querySelector('p');
        if (agentP) agent = agentP.innerText.trim();
    }
    return {
        title: document.querySelector('[data-testid="address-title"]')?.innerText || "",
        beds:  document.querySelector('[data-testid="beds"]')?.innerText || "",
        price: document.querySelector('[data-testid="price"]')?.innerText || "",
        agent: agent

    };
}

// LISTEN FOR COMMANDS
chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {

    if (req.action === "scrapeListing") {
        sendResponse(scrapeDaftListing());
    }

    if (req.action === "fillForm") {
        fillMessage(req.message);
    }
});

// FILL MESSAGE FIELD
function fillMessage(msg) {
    let field = document.querySelector("textarea");
    if (field) {
        field.focus();
        field.value = msg;
        field.dispatchEvent(new Event("input", { bubbles: true }));
    }
}
