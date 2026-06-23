function getUserSettings(userSettings = {}) {
    const defaultSettings = {
        theme: 'light',
        language: 'en',
        notifications: true
    };

    return {
        theme: userSettings.theme ?? defaultSettings.theme,
        language: userSettings.language ?? defaultSettings.language,
        notifications: userSettings.notifications ?? defaultSettings.notifications
    };
}