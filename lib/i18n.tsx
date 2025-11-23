'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translateToZh } from './translations';

type Language = 'zh' | 'en';

// Simple Simplified to Traditional Chinese conversion map
const s2tMap: Record<string, string> = {
  // Common characters
  '个': '個',
  '们': '們',
  '来': '來',
  '对': '對',
  '国': '國',
  '和': '和',
  '时': '時',
  '现': '現',
  '这': '這',
  '那': '那',
  '样': '樣',
  '里': '裡',
  '图': '圖',
  '为': '為',
  '发': '髮',
  '头发': '頭髮',

  // Photography/Art related
  '拍摄': '拍攝',
  '摄影': '攝影',
  '场景': '場景',
  '背景': '背景',
  '照片': '照片',
  '肖像': '肖像',
  '构图': '構圖',
  '设计': '設計',
  '艺术': '藝術',
  '风格': '風格',
  '环境': '環境',
  '质感': '質感',
  '显示': '顯示',
  '专业': '專業',

  // Clothing/Appearance
  '穿着': '穿著',
  '发型': '髮型',
  '发色': '髮色',
  '时尚': '時尚',

  // Lighting/Visual
  '采用': '採用',
  '侧光': '側光',
  '照明': '照明',
  '柔和': '柔和',
  '浅景深': '淺景深',
  '户外': '戶外',

  // Actions
  '给': '給',
  '生成': '生成',
  '创意': '創意',

  // Others
  '工作室': '工作室',
  '一位': '一位',
  '黑色': '黑色',
  'T恤': 'T恤',
  '人物': '人物',
  '在': '在',
  '前': '前',
  '的': '的',
  '半身': '半身',
  '图里': '圖裡',
  '猎人': '獵人',
  '师': '師',
  '高级': '高級',
  '丝般': '絲般',
  '顺滑': '順滑',
};

// Convert simplified Chinese to traditional Chinese
function convertToTraditional(text: string): string {
  let result = text;
  for (const [simplified, traditional] of Object.entries(s2tMap)) {
    result = result.replace(new RegExp(simplified, 'g'), traditional);
  }
  return result;
}

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  convertText: (text: string) => string;
  shouldShowChineseContent: (text: string) => boolean;
}

const translations = {
  zh: {
    'site.title': 'Banana',
    'site.subtitle': 'Pro',
    'site.description': 'Awesome Nano-Banana-Pro Images Collection',
    'filter.all': '全部',
    'card.author': '作者',
    'card.usage': '使用說明',
    'card.prompt': '提示詞',
    'card.reference': '參照圖',
    'card.output': '完成圖',
    'card.copy': '複製',
    'card.copied': '✓ 已複製',
    'card.vertexai': 'Vertex AI',
    'card.viewSource': '查看來源',
    'footer.text': '由 Next.js & RetroUI 風格驅動',
    'footer.source': '提詞來自',
    'language.toggle': 'EN',
  },
  en: {
    'site.title': 'Banana',
    'site.subtitle': 'Pro',
    'site.description': 'Awesome Nano-Banana-Pro Images Collection',
    'filter.all': 'All',
    'card.author': 'AUTHOR',
    'card.usage': 'Usage',
    'card.prompt': 'Prompt',
    'card.reference': 'Reference',
    'card.output': 'Output',
    'card.copy': 'Copy',
    'card.copied': '✓ Copied',
    'card.vertexai': 'Vertex AI',
    'card.viewSource': 'View Source',
    'footer.text': 'Powered by Next.js & RetroUI Style',
    'language.toggle': '中文',
  },
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.zh] || key;
  };

  const convertText = (text: string): string => {
    if (language === 'zh') {
      // First try to translate English to Chinese
      const translated = translateToZh(text);
      if (translated !== text) {
        return translated;
      }

      // If text contains ' / ', split and translate each part
      if (text.includes(' / ')) {
        const parts = text.split(' / ');
        const translatedParts = parts.map(part => {
          const partTranslated = translateToZh(part.trim());
          return partTranslated !== part.trim() ? partTranslated : convertToTraditional(part.trim());
        });
        return translatedParts.join(' / ');
      }

      // If no translation found, convert simplified to traditional Chinese
      return convertToTraditional(text);
    }
    // In English mode, return original text
    return text;
  };

  const shouldShowChineseContent = (text: string): boolean => {
    // In English mode, hide Chinese content
    if (language === 'en') {
      // Check if text contains Chinese characters
      return !/[\u4e00-\u9fa5]/.test(text);
    }
    // In Chinese mode, show all content
    return true;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, convertText, shouldShowChineseContent }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
