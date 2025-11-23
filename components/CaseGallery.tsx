'use client';

import { useState } from 'react';
import { Case } from '@/lib/cases';
import { PromptCard } from './PromptCard';
import { I18nProvider, useI18n } from '@/lib/i18n';

interface CaseGalleryProps {
  allCases: Case[];
  allTags: string[];
}

function CaseGalleryContent({ allCases, allTags }: CaseGalleryProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const { language, setLanguage, t, convertText } = useI18n();

  const cases = selectedTag === 'All'
    ? allCases
    : allCases.filter(c => c.tag === selectedTag);

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <main className="min-h-screen bg-black p-8 font-sans">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center relative">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="absolute top-0 right-0 border-2 border-black bg-yellow-400 px-4 py-2 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            {t('language.toggle')}
          </button>

          <h1 className="mb-4 text-6xl font-black uppercase tracking-tighter md:text-8xl">
            {t('site.title')}<span className="text-yellow-500">{t('site.subtitle')}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl font-bold text-gray-700 border-4 border-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            {t('site.description')}
          </p>
        </header>

        {/* Tag Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedTag('All')}
            className={`border-4 border-black px-6 py-2 font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
              selectedTag === 'All'
                ? 'bg-yellow-400'
                : 'bg-white'
            }`}
          >
            {t('filter.all')}
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`border-4 border-black px-6 py-2 font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                selectedTag === tag
                  ? 'bg-yellow-400'
                  : 'bg-white'
              }`}
            >
              {convertText(tag)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-8">
          {cases.map((item) => (
            <PromptCard key={item.id} data={item} />
          ))}
        </div>

        <footer className="mt-16 text-center font-bold text-gray-500">
          <p>{t('footer.text')}</p>
          <p className="mt-2 text-sm">
            {t('footer.source')} <a href="https://github.com/cnych/awesome-banana-pro" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">awesome-banana-pro</a>
          </p>
        </footer>
      </div>
    </main>
  );
}

export default function CaseGallery({ allCases, allTags }: CaseGalleryProps) {
  return (
    <I18nProvider>
      <CaseGalleryContent allCases={allCases} allTags={allTags} />
    </I18nProvider>
  );
}
