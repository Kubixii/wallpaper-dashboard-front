export interface Icon {
  id: string;
  icon: string;
  title: string;
}

export type Desktop = Icon[];

export type DesktopMode = 'default' | 'edit';
