'use client';
import { useLanguage } from '../../components/language-provider';
import { ViolationTable } from '../../components/violation-table';

const data = [
  { id: '1', date: '2024-01-01', agent: 'Agent 1', location: 'NY', type: 'Policy A' },
  { id: '2', date: '2024-01-02', agent: 'Agent 2', location: 'LA', type: 'Policy B' }
];

export default function ViolationsPage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{t('violations')}</h1>
      <div className="flex flex-wrap gap-2">
        <select className="rounded border p-2">
          <option>Date</option>
        </select>
        <select className="rounded border p-2">
          <option>Agent</option>
        </select>
        <select className="rounded border p-2">
          <option>Location</option>
        </select>
        <select className="rounded border p-2">
          <option>Violation</option>
        </select>
      </div>
      <ViolationTable data={data} />
    </div>
  );
}
