import { useQuery } from '@tanstack/react-query';
import kpiData from '../mock-data/kpis.json';
import alertData from '../mock-data/alerts.json';

export function useKpis() {
  return useQuery({
    queryKey: ['kpis'],
    queryFn: async () => kpiData
  });
}

export function useAlerts() {
  return useQuery({
    queryKey: ['alerts'],
    queryFn: async () => alertData
  });
}
