import { getAllCases, getAllTags } from '@/lib/cases';
import CaseGallery from '@/components/CaseGallery';

export default function Home() {
  const allCases = getAllCases();
  const allTags = getAllTags();

  return <CaseGallery allCases={allCases} allTags={allTags} />;
}
