export const constants = {
    objectTypeId: {
        mediaAsset: 1, imageAsset: 3
    },
    actions: {
        enable: 'enable', delete: 'destroy', start: 'Started', cancel: 'Cancelled', complete: 'Completed'
    },
    account: {
        enable: 'enable', delete: 'delete'
    },
    actionTimeout: 3000,
    waitTimeout: 10000,
    collectionWaitTimeout: 5000,
    eventTimeInterval: 5,
    timeInterval: 25,
    assetSearchInterval: 4,

    // TODO: Workflow to be added to CM bundle to run through multiple env. Need to remove the workflowid hardcoded value.
    playableAssetWorkflowId: 64110,
    subtitleAssetWorkflowId: 158625,
    taskWorkflowId: 98244,
    playableAssets: {
        '24fps': 'Playable Media - 24fps', '28fps': 'Playable Media - 28fps'
    },
    subtitleAssets: {
        'English': 'Subtitle English', 'EnglishFile': 'SpanishSubtitle.vtt'
    },
    accounts: {
        master: 'master', secondaryUser: 'Secondary User'
    },
    itemsPerPage: {
        10: '10', 25: '25', 50: '50', 100: '100'
    },
    mediaAsset: {
        type: 'media-asset'
    },
    subtitleAsset: {
        type: 'subtitle-asset'
    },
    imageAsset: {
        type: 'image-asset'
    },
    actionTableSelector: '#subview_layout > table',
    pagination: {
        100: 100, 50: 50, 25: 25, 10: 10
    }
}
