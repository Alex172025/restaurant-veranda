import { Facebook, Instagram, Send } from "lucide-react";

const ICONS = { instagram: Instagram, facebook: Facebook, telegram: Send } as const;

export function SocialIcon({ id, className }: { id: keyof typeof ICONS; className?: string }) {
  const Icon = ICONS[id];
  return <Icon className={className} strokeWidth={1.6} />;
}
