import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export interface Case {
  id: string;
  title: string;
  tag: string;
  prompt: string;
  author: string;
  source: string;
  img: string;
  /** 參照圖片列表 */
  referenceImages: string[];
  /** 圖片描述/使用說明 */
  description: string;
}

const casesDirectory = path.join(process.cwd(), 'public', 'cases');

export function getAllCases(): Case[] {
  // Get file names under /cases
  if (!fs.existsSync(casesDirectory)) {
    return [];
  }

  const caseDirs = fs.readdirSync(casesDirectory).filter(file => {
    return fs.statSync(path.join(casesDirectory, file)).isDirectory();
  });

  const allCasesData = caseDirs.map(dir => {
    const id = dir;
    const casePath = path.join(casesDirectory, id, 'case.yml');
    const attributionPath = path.join(casesDirectory, id, 'ATTRIBUTION.yml');

    let caseData: any = {};
    let attributionData: any = {};

    if (fs.existsSync(casePath)) {
      const fileContents = fs.readFileSync(casePath, 'utf8');
      caseData = yaml.load(fileContents) || {};
    }

    if (fs.existsSync(attributionPath)) {
      const fileContents = fs.readFileSync(attributionPath, 'utf8');
      attributionData = yaml.load(fileContents) || {};
    }

    // Map fields
    // 1. title
    const title = caseData.title || attributionData.title || 'Untitled';

    // 2. tag
    // Handle capability_type being either a string or an array
    let tag = 'General';
    if (caseData.capability_type) {
      if (Array.isArray(caseData.capability_type)) {
        // If it's an array, join with ' / ' separator
        tag = caseData.capability_type.join(' / ');
      } else {
        tag = caseData.capability_type;
      }
    } else if (caseData.capability_code) {
      tag = caseData.capability_code;
    }

    // 3. Prompt
    const prompt = caseData.prompt || '';

    // 4. author
    const author = attributionData.prompt_author || caseData.author || 'Unknown';

    // 5. source
    let source = '';
    if (caseData.source_links && caseData.source_links.length > 0) {
      source = caseData.source_links[0].url;
    } else if (attributionData.source_links && attributionData.source_links.length > 0) {
      source = attributionData.source_links[0].url;
    }



    // 7. img
    // The image path should be relative to public, so /cases/{id}/{image_filename}
    const imgFilename = caseData.image || 'case.jpg';
    const img = `/cases/${id}/${imgFilename}`;

    // 8. referenceImages
    // 將 reference_images 陣列轉換為完整路徑
    const referenceImages = (caseData.reference_images || []).map((filename: string) =>
      `/cases/${id}/${filename}`
    );

    // 9. description - 使用 alt_text 作為描述
    const description = caseData.alt_text || '';

    return {
      id,
      title,
      tag,
      prompt,
      author,
      source,
      img,
      referenceImages,
      description,
    };
  });

  // Sort by id (numeric)
  return allCasesData.sort((a, b) => parseInt(a.id) - parseInt(b.id));
}

export function getAllTags(): string[] {
  const cases = getAllCases();
  const tags = new Set(cases.map(c => c.tag));
  return Array.from(tags).sort();
}
