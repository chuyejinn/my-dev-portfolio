import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa';
import { RiOpenaiFill } from 'react-icons/ri';
import {
  SiCss,
  SiGradio,
  SiGradle,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMysql,
  SiNetlify,
  SiPython,
  SiSpring,
  SiSpringboot,
  SiSwagger,
  SiThymeleaf,
} from 'react-icons/si';
import { cn } from '@/lib/utils';

type TechIconDef = {
  icon: IconType;
  /** 브랜드 색. 없으면 글자색(currentColor)을 따라가서 라이트/다크 모두에서 보이게 함 */
  color?: string;
};

// 키는 소문자 + 버전 숫자 제거 기준 (예: "Java 17" → "java", "Spring Boot 3" → "spring boot")
const TECH_ICONS: Record<string, TechIconDef> = {
  java: { icon: FaJava, color: '#ED8B00' },
  'spring boot': { icon: SiSpringboot, color: '#6DB33F' },
  spring: { icon: SiSpring, color: '#6DB33F' },
  jpa: { icon: SiHibernate, color: '#BCAE79' },
  hibernate: { icon: SiHibernate, color: '#BCAE79' },
  mysql: { icon: SiMysql, color: '#4479A1' },
  jwt: { icon: SiJsonwebtokens },
  swagger: { icon: SiSwagger, color: '#85EA2D' },
  aws: { icon: FaAws, color: '#FF9900' },
  'aws ec2': { icon: FaAws, color: '#FF9900' },
  'aws rds': { icon: FaAws, color: '#FF9900' },
  gradle: { icon: SiGradle },
  html: { icon: SiHtml5, color: '#E34F26' },
  css: { icon: SiCss, color: '#1572B6' },
  javascript: { icon: SiJavascript, color: '#F7DF1E' },
  python: { icon: SiPython, color: '#3776AB' },
  'openai api': { icon: RiOpenaiFill },
  openai: { icon: RiOpenaiFill },
  gradio: { icon: SiGradio, color: '#F97316' },
  thymeleaf: { icon: SiThymeleaf, color: '#005F0F' },
  netlify: { icon: SiNetlify, color: '#00C7B7' },
};

function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*\s*$/, '') // 끝의 버전 숫자 제거 (띄어쓰기 뒤 숫자만, "EC2"는 유지)
    .trim();
}

export function getTechIcon(name: string): TechIconDef | undefined {
  return TECH_ICONS[normalize(name)];
}

type TechIconProps = {
  name: string;
  className?: string;
};

/** 기술 이름에 맞는 아이콘. 등록되지 않은 기술이면 아무것도 렌더링하지 않음 */
export function TechIcon({ name, className }: TechIconProps) {
  const def = getTechIcon(name);
  if (!def) return null;
  const Icon = def.icon;
  return (
    <Icon
      aria-hidden
      className={cn('size-3.5 shrink-0', className)}
      style={def.color ? { color: def.color } : undefined}
    />
  );
}
