import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type Props = {
  feature: Feature;
};

const FeatureCard = ({ feature: { icon, title, description } }: Props) => {
  const Icon = icon;
  return (
    <div
      className="bg-gray-50 hover:bg-teal-50
  space-y-4 text-center p-6 rounded-xl transition duration-300
  "
    >
      <div
        className="bg-teal-50 text-teal-600 w-16 h-16
      rounded-full grid place-items-center mx-auto"
      >
        <Icon />
      </div>
      <h3 className="text-3xl font-semibold text-slate-900">{title}</h3>
      <p className="text-base text-slate-600 font-base">{description}</p>
    </div>
  );
};

export default FeatureCard;
