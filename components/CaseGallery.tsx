'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { language, setLanguage, t, convertText } = useI18n();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const ITEMS_PER_PAGE = 10;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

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
    setIsDropdownOpen(false); // Close dropdown after selection
  };

  return (
    <main className="min-h-screen bg-black p-4 md:p-8 font-sans">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 md:mb-12 text-center relative">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="absolute top-0 right-0 border-2 border-black bg-yellow-400 px-3 py-1 md:px-4 md:py-2 font-black uppercase text-sm md:text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            {t('language.toggle')}
          </button>

          <h1 className="mb-4 text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter">
            {t('site.title')}<span className="text-yellow-500">{t('site.subtitle')}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base md:text-xl font-bold text-gray-700 border-4 border-black bg-white p-3 md:p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            {t('site.description')}
          </p>
        </header>

        {/* Tag Filters - Desktop: Buttons, Mobile: Dropdown */}
        <div className="mb-8">
          {/* Mobile Custom Dropdown */}
          <div className="md:hidden relative" ref={dropdownRef}>
            {/* Dropdown Button */}
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full border-4 border-black bg-yellow-400 px-4 py-3 font-black uppercase text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between"
            >
              <span>{selectedTag === 'All' ? t('filter.all') : convertText(selectedTag)}</span>
              <svg
                className={`w-6 h-6 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="black"
                strokeWidth="3"
              >
                <path strokeLinecap="square" strokeLinejoin="miter" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute z-10 w-full mt-2 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-h-96 overflow-y-auto">
                <button
                  onClick={() => handleTagChange('All')}
                  className={`w-full px-4 py-3 font-black uppercase text-left border-b-4 border-black transition-colors ${
                    selectedTag === 'All'
                      ? 'bg-yellow-400 text-black'
                      : 'bg-white text-black hover:bg-gray-100'
                  }`}
                >
                  {t('filter.all')}
                </button>
                {allTags.map((tag, index) => (
                  <button
                    key={tag}
                    onClick={() => handleTagChange(tag)}
                    className={`w-full px-4 py-3 font-black uppercase text-left transition-colors ${
                      index < allTags.length - 1 ? 'border-b-4 border-black' : ''
                    } ${
                      selectedTag === tag
                        ? 'bg-yellow-400 text-black'
                        : 'bg-white text-black hover:bg-gray-100'
                    }`}
                  >
                    {convertText(tag)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex flex-wrap gap-3">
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {cases.map((item) => (
            <PromptCard key={item.id} data={item} />
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 md:mt-12 flex items-center justify-center gap-2 md:gap-4">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`border-4 border-black px-4 md:px-6 py-2 md:py-3 font-black uppercase text-sm md:text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                currentPage === 1
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {t('pagination.prev')}
            </button>

            <div className="border-4 border-black bg-yellow-400 px-4 md:px-6 py-2 md:py-3 font-black text-black text-sm md:text-base">
              {currentPage} / {totalPages}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`border-4 border-black px-4 md:px-6 py-2 md:py-3 font-black uppercase text-sm md:text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                currentPage === totalPages
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {t('pagination.next')}
            </button>
          </div>
        )}

        <footer className="mt-16 text-center font-bold text-white">
          <p className="text-sm">
            {t('footer.source')} <a href="https://github.com/muset-ai/awesome-nano-banana-pro" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-400">awesome-nano-banana-pro</a>
          </p>
          <p className="mt-2 text-sm">
            © 2025 <a href="https://mentoverse.in/LukaHuang" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-400">Luka Huang</a>. All rights reserved.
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
