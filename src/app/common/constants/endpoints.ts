export const BASE_PATH = 'http://localhost:3000' as const;

const _ENDPOINTS = {
  INIT_DESKTOP_CONFIG: '/init-desktop-config',
  WALLPAPER: '/wallpaper',
  CREATE_AVAILABLE_ITEMS_AUTO: '/create-available-items/auto',
  CREATE_AVAILABLE_ITEMS_MANUAL: '/create-available-items/manual',
  SAVE_DESKTOP_LAYOUT: '/save-desktop-layout',
  DESKTOP_INSTANCES: '/desktop-instances',
  GET_AVAILABLE_ITEMS: '/get-available-items',
};

type EndpointsType = keyof typeof _ENDPOINTS;

export const ENDPOINTS = Object.assign(
  {},
  ...(Object.keys(_ENDPOINTS) as EndpointsType[]).map(
    (endpoint: EndpointsType) => ({
      [endpoint]: `${BASE_PATH}${_ENDPOINTS[endpoint]}`,
    }),
  ),
) as Record<EndpointsType, string>;
