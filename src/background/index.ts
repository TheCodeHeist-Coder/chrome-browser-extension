
declare const chrome:any;
chrome.runtime.onInstalled.addListener(() => {
    console.log('Background service Worker - WORKING!')
})