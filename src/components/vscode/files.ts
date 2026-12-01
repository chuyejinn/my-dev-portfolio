import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import {
  SiGnubash,
  SiJavascript,
  SiJson,
  SiMarkdown,
  SiTypescript,
  SiYaml,
} from 'react-icons/si';

export type PortfolioFile = {
  id: string;
  name: string;
  /** 상위 폴더 (없으면 루트) */
  folder?: 'src';
  /** 상태바에 표시할 언어 이름 */
  language: string;
  icon: IconType;
  iconColor: string;
  /** 들여쓰기 한 단계 공백 수 */
  tabSize: number;
};

export const ROOT_FOLDER = 'portfolio';

/** 탐색기에 보이는 파일 = 포트폴리오 섹션 (내용은 code/sources.ts에서 코드로 생성) */
export const FILES: PortfolioFile[] = [
  {
    id: 'readme',
    name: 'README.md',
    language: 'Markdown',
    icon: SiMarkdown,
    iconColor: '#519ABA',
    tabSize: 2,
  },
  {
    id: 'about',
    name: 'about.ts',
    folder: 'src',
    language: 'TypeScript',
    icon: SiTypescript,
    iconColor: '#3178C6',
    tabSize: 2,
  },
  {
    id: 'projects',
    name: 'projects.java',
    folder: 'src',
    language: 'Java',
    icon: FaJava,
    iconColor: '#ED8B00',
    tabSize: 4,
  },
  {
    id: 'side-projects',
    name: 'side-projects.js',
    folder: 'src',
    language: 'JavaScript',
    icon: SiJavascript,
    iconColor: '#F7DF1E',
    tabSize: 2,
  },
  {
    id: 'experience',
    name: 'experience.yml',
    folder: 'src',
    language: 'YAML',
    icon: SiYaml,
    iconColor: '#CB171E',
    tabSize: 2,
  },
  {
    id: 'skills',
    name: 'skills.json',
    folder: 'src',
    language: 'JSON',
    icon: SiJson,
    iconColor: '#CBCB41',
    tabSize: 2,
  },
  {
    id: 'education',
    name: 'education.md',
    folder: 'src',
    language: 'Markdown',
    icon: SiMarkdown,
    iconColor: '#519ABA',
    tabSize: 2,
  },
  {
    id: 'contact',
    name: 'contact.sh',
    folder: 'src',
    language: 'Shell Script',
    icon: SiGnubash,
    iconColor: '#4EAA25',
    tabSize: 2,
  },
];

export const DEFAULT_FILE_ID = 'readme';

export function getFile(id: string | null | undefined) {
  return FILES.find((f) => f.id === id);
}

export function filePath(file: PortfolioFile) {
  return file.folder ? `${file.folder}/${file.name}` : file.name;
}
