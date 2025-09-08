interface Utterance {
  speaker: 'agent' | 'user';
  text: string;
}

interface PolicyMatch {
  id: string;
  description: string;
}

export function ConversationViewer({ transcript, policy }: { transcript: Utterance[]; policy: PolicyMatch[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
        {transcript.map((u, i) => (
          <div key={i} className={u.speaker === 'agent' ? 'text-blue-600' : ''}>
            <span className="font-semibold">{u.speaker}: </span>
            {u.text}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {policy.map((p) => (
          <div key={p.id} className="rounded border p-2">
            <div className="font-semibold">{p.id}</div>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
