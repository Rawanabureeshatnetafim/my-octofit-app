import { getPopupPreference, savePopupPreference, clearPopupPreferences } from './storage';

describe('Storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('getPopupPreference', () => {
    it('should return false when no preference is saved', () => {
      const result = getPopupPreference('device-1', 'farm-1');
      expect(result).toBe(false);
    });

    it('should return true when preference is saved', () => {
      savePopupPreference('device-1', 'farm-1', true);
      const result = getPopupPreference('device-1', 'farm-1');
      expect(result).toBe(true);
    });

    it('should return false for different device/farm combination', () => {
      savePopupPreference('device-1', 'farm-1', true);
      const result = getPopupPreference('device-2', 'farm-1');
      expect(result).toBe(false);
    });
  });

  describe('savePopupPreference', () => {
    it('should save preference to localStorage', () => {
      savePopupPreference('device-1', 'farm-1', true);
      const stored = localStorage.getItem('configurationPopupPreference');
      expect(stored).toBeTruthy();
      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(1);
      expect(parsed[0]).toEqual({
        deviceId: 'device-1',
        farmId: 'farm-1',
        doNotShowAgain: true
      });
    });

    it('should update existing preference', () => {
      savePopupPreference('device-1', 'farm-1', true);
      savePopupPreference('device-1', 'farm-1', false);
      const result = getPopupPreference('device-1', 'farm-1');
      expect(result).toBe(false);
    });

    it('should handle multiple device/farm combinations', () => {
      savePopupPreference('device-1', 'farm-1', true);
      savePopupPreference('device-2', 'farm-1', true);
      expect(getPopupPreference('device-1', 'farm-1')).toBe(true);
      expect(getPopupPreference('device-2', 'farm-1')).toBe(true);
    });
  });

  describe('clearPopupPreferences', () => {
    it('should clear all preferences', () => {
      savePopupPreference('device-1', 'farm-1', true);
      clearPopupPreferences();
      const result = getPopupPreference('device-1', 'farm-1');
      expect(result).toBe(false);
    });
  });
});
