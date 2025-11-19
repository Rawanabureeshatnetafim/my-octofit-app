import axios from 'axios';
import { DeviceTree } from '../models';
import { mockDeviceApi } from './mockApi';

// Base URL for the API - should be configured based on environment
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '';
const USE_MOCK_API = !API_BASE_URL || process.env.REACT_APP_USE_MOCK_API === 'true';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const deviceApi = {
  /**
   * Fetches the device tree for a specific device
   * @param deviceId - The ID of the device
   * @returns Promise containing the device tree data
   */
  getDeviceTree: async (deviceId: string): Promise<DeviceTree> => {
    // Use mock API if configured or if no base URL is set
    if (USE_MOCK_API) {
      console.log('Using mock API for device tree');
      return mockDeviceApi.getDeviceTree(deviceId);
    }
    
    const response = await apiClient.get<DeviceTree>(`/api/Mobile/devices/${deviceId}/tree`);
    return response.data;
  },
};
