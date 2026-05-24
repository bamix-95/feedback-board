import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => (
  <div className="flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl hover:border-primary transition-colors">
    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-raised text-primary">
      <Icon size={20} />
    </div>
    <h3 className="font-bold text-foreground">{title}</h3>
    <p className="text-sm text-muted leading-relaxed">{description}</p>
  </div>
);

export default FeatureCard;
