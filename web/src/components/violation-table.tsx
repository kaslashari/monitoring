interface Violation {
  id: string;
  agent: string;
  type: string;
  date: string;
  location: string;
}

export function ViolationTable({ data }: { data: Violation[] }) {
  return (
    <table className="w-full border">
      <thead className="bg-gray-50">
        <tr>
          <th className="p-2 text-left">Date</th>
          <th className="p-2 text-left">Agent</th>
          <th className="p-2 text-left">Location</th>
          <th className="p-2 text-left">Type</th>
        </tr>
      </thead>
      <tbody>
        {data.map((v) => (
          <tr key={v.id} className="border-t">
            <td className="p-2">{v.date}</td>
            <td className="p-2">{v.agent}</td>
            <td className="p-2">{v.location}</td>
            <td className="p-2 text-blue-600 underline">
              <a href={`/conversations/${v.id}`}>{v.type}</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
