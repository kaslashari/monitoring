interface Alert {
  id: string;
  message: string;
  severity: 'High' | 'Medium' | 'Low';
}

const severityStyles: Record<Alert['severity'], string> = {
  High: 'bg-red-100 text-red-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Low: 'bg-blue-100 text-blue-800'
};

export function AlertList({ alerts }: { alerts: Alert[] }) {
  return (
    <ul className="space-y-2">
      {alerts.map((a) => (
        <li key={a.id} className="flex items-center justify-between rounded border p-2">
          <span>{a.message}</span>
          <span className={`rounded px-2 py-1 text-xs ${severityStyles[a.severity]}`}>{a.severity}</span>
        </li>
      ))}
    </ul>
  );
}
