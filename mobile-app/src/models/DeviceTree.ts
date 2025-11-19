import { IO } from './IO';

export interface DeviceTree {
  deviceId: string;
  deviceName: string;
  ios: IO[];
}
