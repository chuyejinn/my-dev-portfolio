export const RESUME_PATH = '/resume/yejin-chu-resume.pdf';
/** No PDF is published yet: the buttons show a notice instead. Add the file at RESUME_PATH and set this to true. */
export const RESUME_AVAILABLE = false;
export const GITHUB_URL = 'https://github.com/chuyejinn';
export const EMAIL = 'chuyejin403@gmail.com';

/** Project keys that open in the detail dialog via the URL hash (#key or #key-section). */
export const PROJECT_KEYS = [
  'hospin',
  'olive_you',
  'git_navigator',
  'busmate',
  'festival-test',
] as const;
export type ProjectKey = (typeof PROJECT_KEYS)[number];
