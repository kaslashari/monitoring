import { ConversationViewer } from '../../../components/conversation-viewer';

const transcript = [
  { speaker: 'user', text: 'Hello' },
  { speaker: 'agent', text: 'Hi, how can I help you?' }
];

const policy = [
  { id: 'Greeting', description: 'Agent greeted user within 5s' },
  { id: 'Policy A', description: 'No violations detected' }
];

export default function ConversationPage() {
  return <ConversationViewer transcript={transcript} policy={policy} />;
}
