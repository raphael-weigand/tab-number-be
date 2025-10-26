async function updateTabTitles() {
    const tabs = await chrome.tabs.query({ currentWindow: true });

    for (let i = 0; i < tabs.length; i++) {
        const tab = tabs[i];
        const index = i + 1;

        try {
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: (num) => {
                    const documentName = document.title.split(": ").pop();
                    document.title =`${num}: ${documentName}`;
                },
                args: [index],
            });
        } catch (err) {
            console.warn("Konnte Tab nicht ändern:", tab.url, err);
        }
    }
}

// Wenn Tabs sich ändern oder neu geladen werden
chrome.tabs.onCreated.addListener(updateTabTitles);
chrome.tabs.onRemoved.addListener(updateTabTitles);
chrome.tabs.onMoved.addListener(updateTabTitles);
chrome.tabs.onActivated.addListener(updateTabTitles);
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (changeInfo.status === "complete") updateTabTitles();
});

// Direkt beim Start
updateTabTitles();

