export const BASE_PATH = 'http://localhost:4200/assets/public/';

const _IMAGES = {
  EDIT: 'edit-icon.svg',
  SAVE: 'save.svg',
};

type ImagesType = keyof typeof _IMAGES;

export const IMAGES = Object.assign(
  {},
  ...(Object.keys(_IMAGES) as ImagesType[]).map((image: ImagesType) => ({
    [image]: `${BASE_PATH}${_IMAGES[image]}`,
  })),
);
