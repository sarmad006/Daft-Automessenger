// AUTO LOAD SAVED DATA
document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.local.get(["userData"], ({ userData }) => {
        if (userData) {
            document.getElementById("firstName").value = userData.firstName || "";
            document.getElementById("lastName").value = userData.lastName || "";
            document.getElementById("email").value = userData.email || "";
            document.getElementById("phone").value = userData.phone || "";
            document.getElementById("adults").value = userData.adults || 1;
            document.getElementById("moveIn").value = userData.moveIn || "";
            document.getElementById("pets").value = userData.pets || "No";
        }
    });
});

// SAVE BUTTON
document.getElementById("saveBtn").addEventListener("click", () => {
    const userData = collectFormData();
    chrome.storage.local.set({ userData }, () => {
        alert("Saved successfully!");
    });
});

// FILL FORM BUTTON
document.getElementById("fillBtn").addEventListener("click", async () => {
    const userData = collectFormData();

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        // Request listing data from content script
        chrome.tabs.sendMessage(tabs[0].id, { action: "scrapeListing" }, (listingData) => {

            chrome.runtime.sendMessage(
                { action: "generateMessage", userData, listingData },
                (res) => {
                    // Now tell content script to fill the form
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: "fillForm",
                        userData,
                        message: res.message
                    });
                }
            );

        });
    });
});

function collectFormData() {
    return {
        firstName: document.getElementById("firstName").value,
        lastName:  document.getElementById("lastName").value,
        email:     document.getElementById("email").value,
        phone:     document.getElementById("phone").value,
        adults:    document.getElementById("adults").value,
        moveIn:    document.getElementById("moveIn").value,
        pets:      document.getElementById("pets").value
    };
}
