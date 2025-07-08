import { Subject } from 'rxjs';

export interface GridCell {
  id: string;
  index: number;
  topLeft: {
    x: number;
    y: number;
  };
  bottomRight: {
    x: number;
    y: number;
  };
  data: Icon;
}

export interface Icon {
  icon: string;
  title: string;
}

export type Desktop = {
  desktopIcons: GridCell[];
  desktopInstancesAmount: number;
};

export enum DesktopMode {
  DEFAULT = 'default',
  EDIT = 'edit',
}
