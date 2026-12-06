export const RESUME_PATH = '/resume/yejin-chu-resume.pdf';
/** Resume buttons stay hidden until the PDF exists at RESUME_PATH; flip to true after adding it. */
export const RESUME_AVAILABLE = true;
export const GITHUB_URL = 'https://github.com/chuyejinn';
export const EMAIL = 'chuyejin0403@naver.com';

/** Project keys that open in the detail dialog via the URL hash (#key or #key-section). */
export const PROJECT_KEYS = ['hospin', 'olive_you', 'festival-test'] as const;
export type ProjectKey = (typeof PROJECT_KEYS)[number];
