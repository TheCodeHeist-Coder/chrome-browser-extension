
const handleOnPageClick = (info: any, tab: any) => {
    console.log('Context info', info)
    console.log('Contecxt Tab', tab)
}



const handleOnSelectionClick = (info: any, tab: any) => {
    console.log('Context info', info)
    console.log('Contecxt Tab', tab)
}


declare const chrome: any;
export default chrome.runtime.onInstalled.addListener(() => {
    console.log('Background service Worker - WORKING!')


    chrome.contextMenus.create({
        id: 'some-id-page',
        title: 'New Menu Option - PAGE',
        contexts: ["page"]
    });


    chrome.contextMenus.create({
        id: 'some-id-selection',
        title: 'New Menu Option - SELECTION',
        contexts: ["selection"]
    });

    chrome.contextMenus.onClicked.addListener((info: any, tab: any) => {

        const { menuItemId } = info;

        if (menuItemId === 'some-id-page') handleOnPageClick(info, tab);
        if (menuItemId === 'some-id-selection') handleOnSelectionClick(info, tab);
    });

});

chrome.commands.onCommand.addListener((command: any) => {
    if (command === 'open_side_panel') {
        chrome.windows.getCurrent((w: any) => {
            chrome.sidePanel.open({ windowId: w.id! })
            console.log('Command/Ctrl + O triggered!!')
        })
    }
})