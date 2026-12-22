import { VARIANT } from './variant';

export const IS_LITE = VARIANT === 'lite' || VARIANT === 'remoteplay';
export const IS_REMOTE_PLAY = VARIANT === 'remoteplay';

export const START_URL = IS_REMOTE_PLAY ? 'https://play.xbox.com/remoteplay' : 'https://play.xbox.com/';

export const USER_AGENT =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36';

export const DEFAULTS_VERSION = '1';
export const DEFAULTS = IS_REMOTE_PLAY ? { 'stream.video.preventResolutionDrops': true } : {};
export const EXTRA_CSS = '';
