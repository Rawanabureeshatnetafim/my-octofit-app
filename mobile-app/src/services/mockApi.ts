import { DeviceTree, IOType } from '../models';
import { IO_TYPE_DIGITAL_INPUT, IO_TYPE_DIGITAL_OUTPUT } from '../models/IOType';

// Mock data for testing
const mockIOTypeDigitalOutput: IOType = {
  id: IO_TYPE_DIGITAL_OUTPUT,
  name: 'Digital Output'
};

const mockIOTypeDigitalInput: IOType = {
  id: IO_TYPE_DIGITAL_INPUT,
  name: 'Digital Input'
};

const mockDeviceTree: DeviceTree = {
  deviceId: 'device-123',
  deviceName: 'Main Irrigation Controller',
  ios: [
    {
      id: 'io-1',
      name: 'Main Valve',
      ioAddress: 1,
      ioType: mockIOTypeDigitalOutput
    },
    {
      id: 'io-2',
      name: 'Zone 1 Valve',
      ioAddress: 2,
      ioType: mockIOTypeDigitalOutput
    },
    {
      id: 'io-3',
      name: 'Zone 2 Valve',
      ioAddress: 5,
      ioType: mockIOTypeDigitalOutput
    },
    {
      id: 'io-4',
      name: 'Pump Controller',
      ioAddress: 10,
      ioType: mockIOTypeDigitalOutput
    },
    {
      id: 'io-5',
      name: 'Flow Sensor',
      ioAddress: 1,
      ioType: mockIOTypeDigitalInput
    },
    {
      id: 'io-6',
      name: 'Pressure Switch',
      ioAddress: 3,
      ioType: mockIOTypeDigitalInput
    },
    {
      id: 'io-7',
      name: 'Rain Sensor',
      ioAddress: 5,
      ioType: mockIOTypeDigitalInput
    }
  ]
};

/**
 * Mock device API that simulates network delay
 */
export const mockDeviceApi = {
  getDeviceTree: async (deviceId: string): Promise<DeviceTree> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock data
    return {
      ...mockDeviceTree,
      deviceId
    };
  }
};
