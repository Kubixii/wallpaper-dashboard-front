import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Signal, WritableSignal } from '@angular/core';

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
  icons: GridCell<any>[];
}

interface Empty {
  type: 'empty';
}

export type Desktop = {
  desktopIcons: Signal<GridCell>[];
  desktopInstancesAmount: number;
  cellBaseWidth: number;
  cellBaseHeight: number;
  cellSizeMultiplier: number;
};

export enum DesktopMode {
  DEFAULT = 'default',
  EDIT = 'edit',
}

export type DragOrigin = 'desktop' | 'sidebar' | 'folder';

export interface DragEvent {
  draggedElement: WritableSignal<GridCell<any>>;
  releaseData: CdkDragDrop<any, any, any>;
  dragOrigin: DragOrigin;
  params?: Record<string, any>;
}

export interface BoundingRect {
  topLeft: { x: number; y: number };
  bottomRight: { x: number; y: number };
}
