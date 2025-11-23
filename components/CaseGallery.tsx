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
  const [currentPage, setCurrentPage] = useState(1);
  const { language, setLanguage, t, convertText } = useI18n();

  const ITEMS_PER_PAGE = 10;

  const filteredCases = selectedTag === 'All'
    ? allCases
    : allCases.filter(c => c.tag === selectedTag);

  const totalPages = Math.ceil(filteredCases.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const cases = filteredCases.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  const handleTagChange = (tag: string) => {
    setSelectedTag(tag);
    setCurrentPage(1); // Reset to first page when changing tags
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
            onClick={() => handleTagChange('All')}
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
              onClick={() => handleTagChange(tag)}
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

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`border-4 border-black px-6 py-3 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                currentPage === 1
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {t('pagination.prev')}
            </button>

            <div className="border-4 border-black bg-yellow-400 px-6 py-3 font-black text-black">
              {currentPage} / {totalPages}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`border-4 border-black px-6 py-3 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                currentPage === totalPages
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {t('pagination.next')}
            </button>
          </div>
        )}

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
