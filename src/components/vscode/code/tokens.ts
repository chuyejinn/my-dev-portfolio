/** 문법 강조 종류 → globals.css의 .tok-* 색과 연결 */
export type TokenKind =
  | 'kw' // 키워드 (export, const, public ...)
  | 'ctrl' // 흐름 제어 (return, if ...)
  | 'str' // 문자열
  | 'num' // 숫자
  | 'com' // 주석
  | 'fn' // 함수 이름
  | 'type' // 타입·클래스
  | 'var' // 변수
  | 'prop' // 객체 속성
  | 'key' // YAML/JSON 키
  | 'ann' // 어노테이션·데코레이터
  | 'heading' // 마크다운 제목
  | 'bold' // 마크다운 굵게
  | 'punc'; // 기호

export type Token = {
  text: string;
  kind?: TokenKind;
  href?: string;
  /** 제목처럼 먼저 읽혀야 하는 값: 굵고 밝게 */
  strong?: boolean;
};
export type CodeLine = Token[];

const tok =
  (kind: TokenKind) =>
  (text: string, href?: string): Token => ({ text, kind, href });

export const kw = tok('kw');
export const ctrl = tok('ctrl');
export const str = tok('str');
export const num = tok('num');
export const com = tok('com');
export const fn = tok('fn');
export const type = tok('type');
export const v = tok('var');
export const prop = tok('prop');
export const key = tok('key');
export const ann = tok('ann');
export const heading = tok('heading');
export const bold = tok('bold');
export const p = tok('punc');
export const t = (text: string): Token => ({ text });
export const ind = (spaces: number): Token => ({ text: ' '.repeat(spaces) });
/** 토큰을 강조 표시 (가독성: 제목·이름 같은 핵심 값) */
export const strong = (token: Token): Token => ({ ...token, strong: true });

/** 작은따옴표 문자열 (TS/JS) */
export const q1 = (s: string) =>
  `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
/** 큰따옴표 문자열 (Java/JSON/Shell) */
export const q2 = (s: string) =>
  `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

/** 줄 맨 앞 공백 수 (들여쓰기 가이드·줄바꿈 정렬용) */
export function leadingSpaces(line: CodeLine) {
  const first = line[0];
  if (!first || first.kind) return 0;
  return first.text.length - first.text.trimStart().length;
}
