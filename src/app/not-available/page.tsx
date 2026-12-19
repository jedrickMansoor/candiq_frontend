import NotAvailableContent from './not-available-content';

export default async function NotAvailablePage({
  searchParams,
}: {
  searchParams: Promise<{ feature?: string }>;
}) {
  const { feature } = await searchParams;
  return <NotAvailableContent feature={feature} />;
}
