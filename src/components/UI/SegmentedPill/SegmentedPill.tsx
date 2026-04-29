import { type LucideIcon } from "lucide-react";

interface SegmentedItems {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface SegmentedPillProps {
  items: SegmentedItems[];
}

export const SegmentedPill = ({ items }: SegmentedPillProps) => {
  return (
    <div className="bg-gray-50 rounded-lg border border-gray-300 p-2 flex">
      {items.map(({ icon: Icon, title, description }, index) => (
        <div key={index} className="flex items-center gap-2">
          <Icon size={12} />

          <div className="flex flex-col items-start leading-4">
            <span className="text-[0.625rem]">{title.toUpperCase()}</span>
            <span className="text-[0.625rem] font-bold">{description}</span>
          </div>

          {items.length > 1 && index + 1 !== items.length && (
            <div className="border border-gray-200 h-full mx-2" />
          )}
        </div>
      ))}
    </div>
  );
};
