import { TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "lucide-react";

interface DayTabProps {
  value: string;
  dayNumber: number;
}

export const DayTab = ({ value, dayNumber }: DayTabProps) => {
  return (
    <TabsTrigger
      value={value}
      className="flex items-center gap-2 text-white data-[state=active]:text-black"
    >
      <Calendar className="w-4 h-4" />
      <span className="hidden sm:inline">Day {dayNumber}</span>
      <span className="sm:hidden">D{dayNumber}</span>
    </TabsTrigger>
  );
};
