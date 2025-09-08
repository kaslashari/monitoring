'use client';
import { useState } from 'react';
import { useLanguage } from '../../components/language-provider';

export default function AlertsPage() {
  const { t } = useLanguage();
  const [threshold, setThreshold] = useState(80);
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{t('alerts')}</h1>
      <div className="flex items-center gap-2">
        <label className="font-medium">Enable alerts</label>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setEnabled(e.target.checked)}
        />
      </div>
      <div>
        <label className="font-medium">FCR Threshold: {threshold}%</label>
        <input
          type="range"
          min="50"
          max="100"
          value={threshold}
          onChange={(e) => setThreshold(parseInt(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
