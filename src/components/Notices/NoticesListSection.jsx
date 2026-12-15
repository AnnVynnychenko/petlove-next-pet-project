import { getNotices } from '@/actions/notices/getNotices';
import NoticesList from '@/components/Notices/NoticesList';

export default async function NoticesListSection({
  filters,
  searchQuery,
  currentPage,
  perPage,
}) {
  const noticeData = await getNotices(
    filters,
    searchQuery,
    currentPage,
    perPage
  );

  return (
    <NoticesList
      searchQuery={searchQuery}
      currentPage={currentPage}
      result={noticeData}
    />
  );
}
