// Topic ka apna icon na mile to message wala icon dikhao.
import {
  Headset, Hotel, LockKeyhole, Mail, MessageSquareText, MonitorPlay, Phone, Tag,
} from 'lucide-react';

const icons = {
  'Request a demo': MonitorPlay,
  Pricing: Tag,
  'Technical support': Headset,
  hotelName: Hotel,
  type: MessageSquareText,
  email: Mail,
  phone: Phone,
  lock: LockKeyhole,
};

export default function ContactIcon({ name }) {
  const Icon = icons[name] ?? MessageSquareText;
  return <Icon size={20} aria-hidden="true" />;
}
