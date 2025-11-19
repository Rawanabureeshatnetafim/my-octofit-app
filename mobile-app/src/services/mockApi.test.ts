import { mockDeviceApi } from './mockApi';
import { IO_TYPE_DIGITAL_INPUT, IO_TYPE_DIGITAL_OUTPUT } from '../models/IOType';

describe('Mock Device API', () => {
  describe('getDeviceTree', () => {
    it('should return device tree with correct device ID', async () => {
      const deviceId = 'test-device-123';
      const result = await mockDeviceApi.getDeviceTree(deviceId);
      
      expect(result.deviceId).toBe(deviceId);
      expect(result.deviceName).toBeTruthy();
      expect(result.ios).toBeInstanceOf(Array);
    });

    it('should return IOs with digital outputs', async () => {
      const result = await mockDeviceApi.getDeviceTree('device-123');
      const digitalOutputs = result.ios.filter(io => io.ioType.id === IO_TYPE_DIGITAL_OUTPUT);
      
      expect(digitalOutputs.length).toBeGreaterThan(0);
      digitalOutputs.forEach(io => {
        expect(io.id).toBeTruthy();
        expect(io.name).toBeTruthy();
        expect(io.ioAddress).toBeGreaterThan(0);
      });
    });

    it('should return IOs with digital inputs', async () => {
      const result = await mockDeviceApi.getDeviceTree('device-123');
      const digitalInputs = result.ios.filter(io => io.ioType.id === IO_TYPE_DIGITAL_INPUT);
      
      expect(digitalInputs.length).toBeGreaterThan(0);
      digitalInputs.forEach(io => {
        expect(io.id).toBeTruthy();
        expect(io.name).toBeTruthy();
        expect(io.ioAddress).toBeGreaterThan(0);
      });
    });

    it('should simulate network delay', async () => {
      const startTime = Date.now();
      await mockDeviceApi.getDeviceTree('device-123');
      const endTime = Date.now();
      
      expect(endTime - startTime).toBeGreaterThanOrEqual(1000);
    });
  });
});
