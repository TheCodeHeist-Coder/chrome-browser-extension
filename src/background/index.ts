
declare const chrome:any;
chrome.runtime.onInstalled.addListener(() => {
    console.log('Background service Worker - WORKING!')
})

chrome.commands.onCommand.addListener((command:any) => {
    if(command === 'open_side_panel') {
        chrome.windows.getCurrent((w:any) => {
            chrome.sidePanel.open({windowId: w.id!})
            console.log('Command/Ctrl + O triggered!!')
        })
    }
})