'use client';
import { useLanguage } from '../components/language-provider';
import { KpiCard } from '../components/kpi-card';
import { AlertList } from '../components/alert-list';
import { TrendChart } from '../components/trend-chart';
import { useKpis, useAlerts } from '../lib/hooks';

export default function Page() {
  const { t } = useLanguage();
  const { data: kpis = [] } = useKpis();
  const { data: alerts = [] } = useAlerts();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{t('dashboard')}</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded border p-4">
          <h2 className="mb-2 text-lg font-semibold">Trend (7d)</h2>
          <TrendChart data={[1, 2, 3, 4, 5, 6, 7]} />
        </div>
        <div className="rounded border p-4">
          <h2 className="mb-2 text-lg font-semibold">Alerts</h2>
          <AlertList alerts={alerts} />
        </div>
      </div>
    </div>
  );
}
