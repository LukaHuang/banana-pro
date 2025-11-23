'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translateToZh } from './translations';

type Language = 'zh' | 'en';

// Simple Simplified to Traditional Chinese conversion map
const s2tMap: Record<string, string> = {
  // Common characters
  '个': '個', '们': '們', '来': '來', '对': '對', '国': '國', '时': '時', '现': '現',
  '这': '這', '那': '那', '样': '樣', '里': '裡', '图': '圖', '为': '為', '发': '髮',
  '头发': '頭髮', '绝': '絕', '动': '動', '联': '聯', '宁': '寧', '巨': '巨', '号': '號',
  '标': '標', '营': '營', '气': '氣', '满': '滿', '画': '畫', '幅': '幅', '比': '比', '例': '例',
  '官': '官', '方': '方', '戏': '戲', '杰': '傑', '作': '作', '充': '充', '力': '力',

  // Photography/Art related
  '拍摄': '拍攝', '摄影': '攝影', '场景': '場景', '背景': '背景', '照片': '照片',
  '肖像': '肖像', '构图': '構圖', '设计': '設計', '艺术': '藝術', '风格': '風格',
  '环境': '環境', '质感': '質感', '显示': '顯示', '专业': '專業', '海报': '海報',
  '霓虹': '霓虹', '光': '光', '漂': '漂', '浮': '浮', '与': '與', '旋': '旋', '涡': '渦',
  '氛围': '氛圍', '联动': '聯動',

  // Clothing/Appearance
  '穿着': '穿著', '发型': '髮型', '发色': '髮色', '时尚': '時尚', '银发': '銀髮',
  '白发': '白髮', '黑发': '黑髮', '粉发': '粉髮', '夹': '夾', '克': '克',

  // Lighting/Visual
  '采用': '採用', '侧光': '側光', '照明': '照明', '柔和': '柔和', '浅景深': '淺景深',
  '户外': '戶外', '灯': '燈', '招牌': '招牌', '视觉': '視覺', '焦点': '焦點',
  '主导': '主導', '特色': '特色', '化': '化', '志': '誌', '对': '對', '错': '錯',

  // Actions/States
  '给': '給', '生成': '生成', '创意': '創意', '拿': '拿', '摆': '擺', '姿': '姿', '势': '勢',
  '被': '被', '所': '所', '以': '以', '是': '是', '背': '背', '后': '後', '绝对': '絕對',
  '不': '不', '容': '容', '过': '過', '失': '失', '整': '整', '个': '個', '造': '造',

  // Descriptive
  '未来': '未來', '城': '城', '市': '市', '夜': '夜', '景': '景', '间': '間', '街': '街',
  '道': '道', '能': '能', '量': '量', '活': '活', '女': '女', '孩': '孩', '男': '男',
  '每': '每', '人': '人', '都': '都', '杯': '杯', '上': '上', '下': '下', '位': '位',

  // Numbers/Quantifiers
  '四': '四', '一': '一', '两': '兩', '双': '雙',

  // Others
  '工作室': '工作室', '黑色': '黑色', 'T恤': 'T恤', '半身': '半身',
  '猎人': '獵人', '师': '師', '高级': '高級', '丝般': '絲般', '顺滑': '順滑',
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
    'card.vertexai': 'Vertex AI Studio',
    'card.viewSource': '查看來源',
    'pagination.prev': '上一頁',
    'pagination.next': '下一頁',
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
    'card.vertexai': 'Vertex AI Studio',
    'card.viewSource': 'View Source',
    'pagination.prev': 'Previous',
    'pagination.next': 'Next',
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
