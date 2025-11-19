import { IOType } from './IOType';

export interface IO {
  id: string;
  name: string;
  ioAddress: number;
  ioType: IOType;
}
