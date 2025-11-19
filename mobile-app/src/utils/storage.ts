/**
 * Storage utility for managing shared preferences
 * Uses localStorage for web, can be adapted for mobile platforms
 */

const POPUP_PREFERENCE_KEY = 'configurationPopupPreference';

export interface PopupPreference {
  deviceId: string;
  farmId: string;
  doNotShowAgain: boolean;
}

/**
 * Get the popup preference for a specific device and farm
 */
export const getPopupPreference = (deviceId: string, farmId: string): boolean => {
  try {
    const stored = localStorage.getItem(POPUP_PREFERENCE_KEY);
    if (!stored) return false;
    
    const preferences: PopupPreference[] = JSON.parse(stored);
    const preference = preferences.find(
      p => p.deviceId === deviceId && p.farmId === farmId
    );
    
    return preference?.doNotShowAgain || false;
  } catch (error) {
    console.error('Error reading popup preference:', error);
    return false;
  }
};

/**
 * Save the popup preference for a specific device and farm
 */
export const savePopupPreference = (
  deviceId: string,
  farmId: string,
  doNotShowAgain: boolean
): void => {
  try {
    const stored = localStorage.getItem(POPUP_PREFERENCE_KEY);
    let preferences: PopupPreference[] = stored ? JSON.parse(stored) : [];
    
    // Remove existing preference for this device/farm combination
    preferences = preferences.filter(
      p => !(p.deviceId === deviceId && p.farmId === farmId)
    );
    
    // Add new preference
    if (doNotShowAgain) {
      preferences.push({ deviceId, farmId, doNotShowAgain });
    }
    
    localStorage.setItem(POPUP_PREFERENCE_KEY, JSON.stringify(preferences));
  } catch (error) {
    console.error('Error saving popup preference:', error);
  }
};

/**
 * Clear all popup preferences
 */
export const clearPopupPreferences = (): void => {
  try {
    localStorage.removeItem(POPUP_PREFERENCE_KEY);
  } catch (error) {
    console.error('Error clearing popup preferences:', error);
  }
};
