import { Bug, Lightbulb, ThumbsUp, LayoutDashboard } from "lucide-react";
import FeatureCard from "./FeaturedCard";

const features = [
  {
    icon: Bug,
    title: "Bug Reports",
    description:
      "Users can report bugs directly on your board. Track and resolve them with clear status updates.",
  },
  {
    icon: Lightbulb,
    title: "Feature Requests",
    description:
      "Let users suggest features. Prioritize by votes so you always build what matters most.",
  },
  {
    icon: ThumbsUp,
    title: "Voting System",
    description:
      "One vote per user per post. Instantly see what your community cares about most.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboard",
    description:
      "Manage boards, update post statuses, and moderate content — all from a clean admin panel.",
  },
];

const FeaturesSection = () => (
  <section className="w-full max-w-4xl mx-auto px-4 flex flex-col gap-8">
    <div className="text-center space-y-2">
      <h2 className="text-3xl font-black text-foreground">
        Everything you need
      </h2>
      <p className="text-muted">
        No fluff. Just the tools to listen to your users.
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {features.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
      ))}
    </div>
  </section>
);

export default FeaturesSection;
