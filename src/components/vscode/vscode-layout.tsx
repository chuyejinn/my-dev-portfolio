'use client';

import { useState, useSyncExternalStore } from 'react';
import { useMessages, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { Globe, Moon, Sun } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import {
  VscAccount,
  VscBroadcast,
  VscBell,
  VscCheck,
  VscChevronDown,
  VscChevronRight,
  VscClose,
  VscError,
  VscExtensions,
  VscFiles,
  VscOpenPreview,
  VscGitBranch,
  VscSearch,
  VscSettingsGear,
  VscSourceControl,
  VscWarning,
} from 'react-icons/vsc';
import { cn } from '@/lib/utils';
import { useLocaleSwitch } from '@/lib/use-locale-switch';
import {
  DEFAULT_FILE_ID,
  FILES,
  ROOT_FOLDER,
  filePath,
  getFile,
  type PortfolioFile,
} from './files';
import { CodeView } from './code/code-view';
import { getSource, type Messages } from './code/sources';

const HASH_EVENT = 'vscode-hashchange';

// ── 열린 파일 = URL 해시 (#src/about.ts) : 새로고침·공유해도 같은 파일이 열림 ──
function subscribeHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  window.addEventListener(HASH_EVENT, callback);
  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener(HASH_EVENT, callback);
  };
}
const getHash = () => decodeURIComponent(window.location.hash.slice(1));
const getServerHash = () => '';

function fileFromHash(hash: string) {
  return FILES.find((f) => filePath(f) === hash) ?? getFile(DEFAULT_FILE_ID)!;
}

function setHashFile(file: PortfolioFile) {
  history.replaceState(null, '', `#${filePath(file)}`);
  window.dispatchEvent(new Event(HASH_EVENT));
}

function FileIcon({
  file,
  className,
}: {
  file: PortfolioFile;
  className?: string;
}) {
  const Icon = file.icon;
  return (
    <Icon
      aria-hidden
      className={cn('size-3.5 shrink-0', className)}
      style={{ color: file.iconColor }}
    />
  );
}

export function VSCodeLayout() {
  const t = useTranslations('vscode');
  const tTheme = useTranslations('theme');
  const tNav = useTranslations('nav');
  const { resolvedTheme, setTheme } = useTheme();
  const { locale, nextLocale, switchLocale, isSwitching } = useLocaleSwitch();

  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const activeFile = fileFromHash(hash);

  const [openIds, setOpenIds] = useState<string[]>([DEFAULT_FILE_ID]);
  const [explorerOpen, setExplorerOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(true);

  // 해시로 바로 열린 파일도 탭에 포함
  const tabs = FILES.filter(
    (f) => openIds.includes(f.id) || f.id === activeFile.id
  );

  const openFile = (file: PortfolioFile) => {
    setOpenIds((ids) => (ids.includes(file.id) ? ids : [...ids, file.id]));
    setHashFile(file);
    // 모바일에서는 파일을 열면 탐색기를 닫아 에디터를 보여줌
    if (window.matchMedia('(max-width: 767px)').matches) setExplorerOpen(false);
  };

  const closeFile = (file: PortfolioFile) => {
    const index = tabs.findIndex((f) => f.id === file.id);
    const remaining = tabs.filter((f) => f.id !== file.id);
    setOpenIds(remaining.map((f) => f.id));
    if (file.id === activeFile.id) {
      // 닫은 탭의 옆 탭을 열고, 남은 탭이 없으면 README로
      const next =
        remaining[Math.min(index, remaining.length - 1)] ??
        getFile(DEFAULT_FILE_ID)!;
      setHashFile(next);
    }
  };

  const srcFiles = FILES.filter((f) => f.folder === 'src');
  const rootFiles = FILES.filter((f) => !f.folder);
  const messages = useMessages() as unknown as Messages;
  const lines = getSource(activeFile.id, messages);

  const treeItem = (file: PortfolioFile, depth: number) => {
    const active = file.id === activeFile.id;
    return (
      <li key={file.id}>
        <button
          type='button'
          onClick={() => openFile(file)}
          aria-current={active ? 'page' : undefined}
          style={{ paddingLeft: 12 + depth * 14 }}
          className={cn(
            'flex w-full items-center gap-1.5 py-[3px] pr-3 text-left text-[13px] outline-none',
            'hover:bg-[var(--vsc-hover)] focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--vsc-accent)]',
            active && 'bg-[var(--vsc-selected)] text-[var(--vsc-fg-strong)]'
          )}
        >
          <FileIcon file={file} />
          <span className='truncate'>{file.name}</span>
        </button>
      </li>
    );
  };

  return (
    <div className='vscode flex h-dvh flex-col overflow-hidden bg-[var(--vsc-editor)] font-sans text-[var(--vsc-fg)]'>
      {/* ── Title bar ── */}
      <div className='flex h-9 shrink-0 items-center border-b border-[var(--vsc-border)] bg-[var(--vsc-chrome)] px-3 text-xs'>
        <div className='flex items-center gap-1.5' aria-hidden>
          <span className='size-3 rounded-full bg-[#ff5f57]' />
          <span className='size-3 rounded-full bg-[#febc2e]' />
          <span className='size-3 rounded-full bg-[#28c840]' />
        </div>
        <p className='flex-1 truncate text-center text-[var(--vsc-fg-muted)]'>
          {activeFile.name} — {ROOT_FOLDER} — Yejin Chu
        </p>
        <div className='flex items-center gap-1'>
          <Link
            href='/'
            aria-label={t('backToScroll')}
            title={t('backToScroll')}
            // 눈에 잘 띄도록 강조색 테두리 + 옅은 배경
            className='flex items-center gap-1 rounded-md border border-[var(--vsc-accent)] bg-[color-mix(in_srgb,var(--vsc-accent)_14%,transparent)] px-2 py-0.5 font-medium text-[var(--vsc-accent)] transition-colors hover:bg-[var(--vsc-accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vsc-accent)]'
          >
            <VscOpenPreview aria-hidden className='size-3.5' />
            <span className='hidden sm:inline'>Open Preview</span>
          </Link>
          <button
            type='button'
            onClick={() => switchLocale()}
            disabled={isSwitching}
            aria-label={tNav('switchLanguage')}
            title={tNav('switchLanguage')}
            className='flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold uppercase text-[var(--vsc-fg-muted)] hover:bg-[var(--vsc-hover)] hover:text-[var(--vsc-fg-strong)] disabled:opacity-60'
          >
            <Globe aria-hidden className='size-3.5' />
            <span lang={nextLocale}>{nextLocale}</span>
          </button>
          <button
            type='button'
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
            aria-label={`${tTheme('light')} / ${tTheme('dark')}`}
            title={`${tTheme('light')} / ${tTheme('dark')}`}
            className='rounded p-1 text-[var(--vsc-fg-muted)] hover:bg-[var(--vsc-hover)] hover:text-[var(--vsc-fg-strong)]'
          >
            {/* 서버/클라이언트 렌더 차이를 피하려고 CSS로 아이콘 전환 */}
            <Sun aria-hidden className='hidden size-3.5 dark:block' />
            <Moon aria-hidden className='size-3.5 dark:hidden' />
          </button>
        </div>
      </div>

      <div className='relative flex min-h-0 flex-1'>
        {/* ── Activity bar ── */}
        <nav
          aria-label='Activity bar'
          className='flex w-12 shrink-0 flex-col items-center justify-between border-r border-[var(--vsc-border)] bg-[var(--vsc-chrome)] py-1'
        >
          <div className='flex flex-col items-center'>
            <button
              type='button'
              onClick={() => setExplorerOpen((v) => !v)}
              aria-label={t('toggleExplorer')}
              aria-expanded={explorerOpen}
              title={t('toggleExplorer')}
              className={cn(
                'relative flex size-12 items-center justify-center text-[var(--vsc-fg-muted)] hover:text-[var(--vsc-fg-strong)]',
                explorerOpen &&
                  'text-[var(--vsc-fg-strong)] before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:bg-[var(--vsc-accent)]'
              )}
            >
              <VscFiles className='size-6' />
            </button>
            {/* 장식용 아이콘 */}
            {[VscSearch, VscSourceControl, VscExtensions].map((Icon, i) => (
              <span
                key={i}
                aria-hidden
                className='flex size-12 items-center justify-center text-[var(--vsc-fg-muted)] opacity-60'
              >
                <Icon className='size-6' />
              </span>
            ))}
          </div>
          <div className='flex flex-col items-center' aria-hidden>
            {[VscAccount, VscSettingsGear].map((Icon, i) => (
              <span
                key={i}
                className='flex size-12 items-center justify-center text-[var(--vsc-fg-muted)] opacity-60'
              >
                <Icon className='size-6' />
              </span>
            ))}
          </div>
        </nav>

        {/* ── Explorer (side bar) ── */}
        {explorerOpen && (
          <aside
            aria-label={t('explorer')}
            className='absolute inset-y-0 left-12 z-20 flex w-60 flex-col border-r border-[var(--vsc-border)] bg-[var(--vsc-chrome)] shadow-xl md:static md:z-auto md:shadow-none'
          >
            <p className='px-5 py-2.5 text-[11px] uppercase tracking-wider text-[var(--vsc-fg-muted)]'>
              {t('explorer')}
            </p>
            <div className='flex items-center gap-1 px-1 py-1 text-[11px] font-bold uppercase'>
              <VscChevronDown aria-hidden className='size-4' />
              {ROOT_FOLDER}
            </div>
            <ul className='flex-1 overflow-y-auto pb-4'>
              <li>
                <button
                  type='button'
                  onClick={() => setSrcOpen((v) => !v)}
                  aria-expanded={srcOpen}
                  className='flex w-full items-center gap-1 py-[3px] pl-[12px] pr-3 text-left text-[13px] hover:bg-[var(--vsc-hover)]'
                >
                  {srcOpen ? (
                    <VscChevronDown aria-hidden className='size-4 shrink-0' />
                  ) : (
                    <VscChevronRight aria-hidden className='size-4 shrink-0' />
                  )}
                  src
                </button>
                {srcOpen && (
                  <ul className='relative before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-[var(--vsc-border)]'>
                    {srcFiles.map((f) => treeItem(f, 1.6))}
                  </ul>
                )}
              </li>
              {rootFiles.map((f) => treeItem(f, 0.4))}
            </ul>
          </aside>
        )}

        {/* ── Editor group ── */}
        <div className='flex min-w-0 flex-1 flex-col'>
          {/* Tabs */}
          <div
            role='tablist'
            aria-label={t('openEditors')}
            className='flex h-9 shrink-0 overflow-x-auto bg-[var(--vsc-chrome)] [scrollbar-width:none]'
          >
            {tabs.map((file) => {
              const active = file.id === activeFile.id;
              return (
                <div
                  key={file.id}
                  className={cn(
                    'group relative flex shrink-0 items-center border-r border-[var(--vsc-border)] text-[13px]',
                    active
                      ? 'bg-[var(--vsc-editor)] text-[var(--vsc-fg-strong)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[var(--vsc-accent)]'
                      : 'border-b text-[var(--vsc-fg-muted)] hover:bg-[var(--vsc-hover)]'
                  )}
                >
                  <button
                    type='button'
                    role='tab'
                    aria-selected={active}
                    onClick={() => openFile(file)}
                    className='flex h-full items-center gap-1.5 pl-3 pr-1 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--vsc-accent)]'
                  >
                    <FileIcon file={file} />
                    {file.name}
                  </button>
                  <button
                    type='button'
                    onClick={() => closeFile(file)}
                    aria-label={t('closeTab', { name: file.name })}
                    className={cn(
                      'mr-1.5 rounded p-0.5 hover:bg-[var(--vsc-hover-strong)]',
                      active
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                    )}
                  >
                    <VscClose aria-hidden className='size-4' />
                  </button>
                </div>
              );
            })}
            <div className='flex-1 border-b border-[var(--vsc-border)]' />
          </div>

          {/* Breadcrumb */}
          <div className='flex h-6 shrink-0 items-center gap-1 px-4 text-xs text-[var(--vsc-fg-muted)]'>
            <span>{ROOT_FOLDER}</span>
            {activeFile.folder && (
              <>
                <VscChevronRight aria-hidden className='size-3.5' />
                <span>{activeFile.folder}</span>
              </>
            )}
            <VscChevronRight aria-hidden className='size-3.5' />
            <FileIcon file={activeFile} className='size-3' />
            <span className='text-[var(--vsc-fg)]'>{activeFile.name}</span>
          </div>

          {/* Editor: 섹션 내용을 코드로 표시 */}
          <div
            role='tabpanel'
            aria-label={activeFile.name}
            className='flex min-h-0 flex-1'
          >
            <CodeView
              key={`${activeFile.id}-${locale}`}
              lines={lines}
              tabSize={activeFile.tabSize}
            />
          </div>
        </div>
      </div>

      {/* ── Status bar ── */}
      <footer className='flex h-6 shrink-0 items-center justify-between bg-[var(--vsc-statusbar)] pl-2 text-xs text-white'>
        <div className='flex h-full items-center gap-3'>
          <span className='flex items-center gap-1'>
            <VscGitBranch aria-hidden className='size-3.5' />
            main
          </span>
          <span className='flex items-center gap-1' aria-hidden>
            <VscError className='size-3.5' />0
            <VscWarning className='size-3.5' />0
          </span>
        </div>
        <div className='flex h-full items-center gap-3'>
          <span className='hidden md:inline'>Ln {lines.length}, Col 1</span>
          <span className='hidden md:inline'>Spaces: {activeFile.tabSize}</span>
          <span className='hidden sm:inline'>UTF-8</span>
          <span>{activeFile.language}</span>
          <span className='uppercase'>{locale}</span>
          <span className='hidden items-center gap-1 sm:flex'>
            <VscCheck aria-hidden className='size-3.5' />
            Prettier
          </span>
          <VscBell aria-hidden className='size-3.5' />
          {/* Live Server 확장의 "Go Live" 버튼처럼: 렌더링된 기본 화면으로 이동 */}
          <Link
            href='/'
            aria-label={t('backToScroll')}
            title={t('backToScroll')}
            className='flex h-full items-center gap-1 bg-black/25 px-2.5 font-medium transition-colors hover:bg-black/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-white'
          >
            <VscBroadcast aria-hidden className='size-3.5' />
            Go Live
          </Link>
        </div>
      </footer>
    </div>
  );
}
