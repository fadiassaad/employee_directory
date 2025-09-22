import { IMAGE_CONFIG } from '../constants/app.constants';

export function getImageUrl(picturePath?: string): string {
  if (!picturePath) {
    return IMAGE_CONFIG.DEFAULT_AVATAR;
  }

  return `${picturePath}`;
}

