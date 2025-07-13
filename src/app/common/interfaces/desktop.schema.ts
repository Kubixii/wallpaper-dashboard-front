export interface GridCell<T extends IconTypesUnion = any> {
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
  data: DesktopItem<T>;
}

type DesktopItem<T extends IconTypesUnion> = Extract<IconType, { type: T }>;

export type IconTypesUnion = IconType['type'];

export type IconType = Icon | Folder | Empty;

interface IconCommon {
  type: string;
  icon: string;
  title: string;
}

interface Icon extends IconCommon {
  type: 'icon';
}

interface Folder extends IconCommon {
  type: 'folder';
  icons: Icon[];
}

interface Empty {
  type: 'empty';
}

export type Desktop = {
  desktopIcons: GridCell[];
  desktopInstancesAmount: number;
  cellBaseWidth: number;
  cellBaseHeight: number;
  cellSizeMultiplier: number;
};

export enum DesktopMode {
  DEFAULT = 'default',
  EDIT = 'edit',
}
