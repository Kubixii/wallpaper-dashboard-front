export const BASE_PATH = 'http://localhost:4200/assets/public/';

export const BACKEND_BASE_PATH = 'http://localhost:3000/static';

const _IMAGES = {
  EDIT_PEN: 'edit-icon-pen.svg',
  EDIT: 'edit-icon.svg',
  SAVE: 'save.svg',
  ARROW_UP: 'arrow-up.svg',
  ARROW_DOWN: 'arrow-down.svg',
  CANCEL: 'x-circle.svg',
  ADD_FOLDER: 'add-folder.svg',
  ADD_FILE: 'file-plus.svg',
  UPLOAD: 'upload.svg',
  FOLDER: 'folder.svg',
};

type ImagesType = keyof typeof _IMAGES;

export const IMAGES = Object.assign(
  {},
  ...(Object.keys(_IMAGES) as ImagesType[]).map((image: ImagesType) => ({
    [image]: `${BASE_PATH}${_IMAGES[image]}`,
  })),
);
