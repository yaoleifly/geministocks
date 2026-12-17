import React, { useEffect, useRef, useState } from 'react';
import { ResearchIcon } from './icons/ResearchIcons';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '../hooks/useI18n';
import { OrbitIcon } from './WorkspaceNav';

interface AppHeaderProps {
  apiConfigured: boolean;
  busy?: boolean;
  onNews?: () => void;
  onHistory?: () => void;
  onOpenUserGuide: () => void;
  onOpenApiSettings: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ apiConfigured, onOpenUserGuide, onOpenApiSettings, onNews, onHistory, busy }) => {
  const { t, locale } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event: PointerEvent) => { if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuRef.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [menuOpen]);

  return (
    <header className="workspace-header sticky top-0 z-30 border-b border-stone-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side: Logo & Title */}
          <div className="flex items-center gap-x-3">
            <ResearchIcon name="brand" className="w-8 h-8 lg:hidden" />
            <h1 className="text-xl font-semibold text-gray-800 lg:hidden">
              {t('header.title')}
            </h1>
          </div>

          <p className="hidden lg:block mr-auto text-sm text-stone-500">{locale === 'zh' ? '工作台 / 新研究' : 'Workspace / Research'}</p>
          {/* Right side: Controls */}
          <div className="flex items-center gap-x-2 sm:gap-x-6">
            <span className="hidden xl:block text-xs text-stone-500">{locale === 'zh' ? (apiConfigured ? '模型已配置' : '未配置模型') : (apiConfigured ? 'Model ready' : 'No model configured')}</span>
            <a data-monk-switcher href="https://universe.monk.party/" className="hidden sm:flex lg:hidden min-h-11 min-w-11 items-center justify-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100" aria-label={locale === 'zh' ? 'monk 宇宙：切换到其他服务' : 'monk universe: switch to another service'}><OrbitIcon className="w-5 h-5" /></a>
            {/* 白天 / 黑夜：点击由 index.html 里的统一脚本处理（data-theme-toggle） */}
            <button type="button" data-theme-toggle className="mk-theme flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100" aria-label={locale === 'zh' ? '切换白天 / 黑夜' : 'Toggle light / dark'} title={locale === 'zh' ? '切换白天 / 黑夜' : 'Toggle light / dark'}>
              <svg className="t-sun w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              <svg className="t-moon w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M20.4 15.4A9 9 0 0 1 8.6 3.6 9 9 0 1 0 20.4 15.4Z"/></svg>
            </button>
            {/* API Settings button */}
            <button
              onClick={onOpenApiSettings}
              className={`min-h-11 flex items-center gap-x-1.5 text-xs sm:text-sm font-medium px-3 py-1 rounded-lg border transition-colors ${
                apiConfigured
                  ? 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
              }`}
              aria-label={locale === 'zh' ? '模型 API 设置' : 'Model API Settings'}
            >
              <ResearchIcon name="settings" className="w-4 h-4" />
              <span>{locale === 'zh' ? (apiConfigured ? '模型设置' : '配置模型') : (apiConfigured ? 'API Settings' : 'Setup API')}</span>
            </button>
            <div ref={menuRef} className="relative">
              <button onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-controls="mobile-header-options" className="min-h-11 min-w-11 px-2 text-sm rounded-xl hover:bg-stone-100" aria-label={locale === 'zh' ? '更多选项' : 'More options'}>•••</button>
              {menuOpen && <div id="mobile-header-options" className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-stone-200 bg-white p-3 shadow-lg">
                <div className="lg:hidden">
                  <button disabled={busy} onClick={() => { setMenuOpen(false); onNews?.(); }} className="w-full min-h-11 px-3 text-left text-sm">{locale === 'zh' ? '热点线索' : 'News signals'}</button>
                  <button disabled={busy} onClick={() => { setMenuOpen(false); onHistory?.(); }} className="w-full min-h-11 px-3 text-left text-sm">{locale === 'zh' ? '研究记录' : 'Research history'}</button>
                </div>
                <button onClick={() => { setMenuOpen(false); onOpenUserGuide(); }} className="w-full min-h-11 rounded-lg px-3 text-left text-sm hover:bg-stone-50">{t('header.userGuide')}</button>
                <div className="py-2 sm:hidden"><LanguageSwitcher /></div>
                <a data-monk-switcher href="https://universe.monk.party/" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center gap-2 px-3 text-sm hover:bg-stone-50 rounded-lg lg:hidden"><OrbitIcon className="w-4 h-4" />{locale === 'zh' ? 'monk 宇宙' : 'monk universe'}</a>
                <a href="https://monk.party/invest/pool/" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center px-3 text-sm hover:bg-stone-50 rounded-lg">{locale === 'zh' ? '行业图谱 ↗' : 'Industry map ↗'}</a>
                <a href="https://h5.fotechwealth.com/pages/startAccount.html?channel=030003&aeCode=B2&invitationCode=997NQD&langType=zhCn" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center px-3 text-sm hover:bg-stone-50 rounded-lg">{locale === 'zh' ? '开户 ↗' : 'Open account ↗'}</a>
              </div>}
            </div>
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
