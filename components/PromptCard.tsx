'use client';

import React, { forwardRef, useState } from 'react';
import { Case } from '@/lib/cases';
import { useI18n } from '@/lib/i18n';
import ImageModal from './ImageModal';

/**
 * PromptCard 提示卡片元件
 *
 * 用於展示 AI 提示詞案例的卡片元件，採用 Neobrutalism 設計風格
 *
 * @param data - 案例資料，包含標題、作者、提示詞、圖片等資訊
 * @param ref - React ref，可用於存取底層 div 元素
 *
 * @example
 * ```tsx
 * const cardRef = useRef<HTMLDivElement>(null);
 * <PromptCard ref={cardRef} data={caseData} />
 * ```
 */

interface PromptCardProps {
  /** 案例資料 */
  data: Case;
}

export const PromptCard = forwardRef<HTMLDivElement, PromptCardProps>(({ data }, ref) => {
  const [copied, setCopied] = useState(false);
  const [vertexAICopied, setVertexAICopied] = useState(false);
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);
  const { t, convertText, language, shouldShowChineseContent } = useI18n();

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(data.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenVertexAI = () => {
    // Copy prompt to clipboard
    navigator.clipboard.writeText(data.prompt);
    setVertexAICopied(true);

    // Wait 1 second, then open Vertex AI and reset the copied state
    setTimeout(() => {
      const vertexUrl = 'https://console.cloud.google.com/vertex-ai/studio/';
      window.open(vertexUrl, '_blank', 'noopener,noreferrer');
      setVertexAICopied(false);
    }, 1000);
  };

  return (
    <>
    <div ref={ref} className="h-full flex flex-col justify-between border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div>
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-2xl font-black uppercase leading-tight text-black">{data.title}</h2>
          <span className="inline-block rotate-1 transform border-2 border-black bg-yellow-400 px-3 py-1 text-xs font-bold uppercase text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {convertText(data.tag)}
          </span>
        </div>

        <div className="mb-4 flex items-center gap-2 text-sm font-bold">
          <span className="bg-black text-white px-2 py-0.5">{t('card.author')}</span>
          <span className="text-black">{data.author}</span>
        </div>

        {data.description && shouldShowChineseContent(data.description) && (
          <div className="mb-4">
            <p className="mb-1 font-bold uppercase text-xs text-black">{t('card.usage')}</p>
            <div className="border-2 border-black bg-yellow-50 p-3 text-sm leading-relaxed text-black">
              {convertText(data.description)}
            </div>
          </div>
        )}

        <div className="mb-4">
          <p className="mb-1 font-bold uppercase text-xs text-black">{t('card.prompt')}</p>
          <div className="max-h-32 overflow-y-auto border-2 border-black bg-gray-100 p-3 text-sm font-mono leading-relaxed text-black">
            {convertText(data.prompt)}
          </div>
        </div>

        <div className="mb-4">
          <div className="grid grid-cols-4 gap-4">
            {/* Output Image Column - LEFT (3 columns) */}
            <div className="col-span-3">
              <p className="mb-2 font-bold uppercase text-xs text-black">{t('card.output')}</p>
              <div
                className="border-4 border-black bg-gray-50 cursor-pointer hover:border-yellow-400 transition-colors"
                onClick={() => setModalImage({ src: data.img, alt: data.title })}
              >
                <img
                  src={data.img}
                  alt={data.title}
                  className="w-full h-auto max-h-80 object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Reference Images Column - RIGHT (1 column) */}
            <div className="col-span-1">
              <p className="mb-2 font-bold uppercase text-xs text-black">{t('card.reference')}</p>
              {data.referenceImages && data.referenceImages.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {data.referenceImages.map((refImg, index) => (
                    <div
                      key={index}
                      className="border-4 border-black bg-gray-50 cursor-pointer hover:border-yellow-400 transition-colors"
                      onClick={() => setModalImage({ src: refImg, alt: `參照圖 ${index + 1}` })}
                    >
                      <img
                        src={refImg}
                        alt={`參照圖 ${index + 1}`}
                        className="w-full h-auto max-h-64 object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border-4 border-black bg-gray-200 h-32 flex items-center justify-center">
                  <span className="text-gray-400 font-bold text-sm">-</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      <div className="mt-4 pt-4 border-t-4 border-black">
        {/* All buttons in one row */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleCopyPrompt}
            className="border-2 border-black bg-green-400 py-3 text-center font-black uppercase text-sm text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-green-500 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            {copied ? t('card.copied') : t('card.copy')}
          </button>
          <button
            onClick={handleOpenVertexAI}
            className="border-2 border-black bg-purple-400 py-3 text-center font-black uppercase text-xs text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-purple-500 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            {vertexAICopied ? t('card.copied') : t('card.vertexai')}
          </button>
          {data.source && (
            <a
              href={data.source}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-blue-500 py-3 text-center font-black uppercase text-xs text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-blue-600 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px]"
            >
              {t('card.viewSource')}
            </a>
          )}
        </div>
      </div>
    </div>

    {modalImage && (
      <ImageModal
        src={modalImage.src}
        alt={modalImage.alt}
        onClose={() => setModalImage(null)}
      />
    )}
    </>
  );
});

PromptCard.displayName = 'PromptCard';
