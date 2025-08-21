import { TabsContent } from "@/components/ui/tabs";
import { EventCard } from "./EventCard";

interface DayContentProps {
  day: DaySchedule;
  dayIndex: number;
}

export const DayContent = ({ day, dayIndex }: DayContentProps) => {
  return (
    <TabsContent value={`day${dayIndex + 1}`} className="mt-0">
      <div className="bg-white rounded-xl p-4 sm:p-6">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary100 mb-2">
            {day.title}
          </h2>
          <p className="text-gray-700 text-base sm:text-lg">{day.date}</p>
        </div>

        <div className="space-y-4">
          {day.events.map((event, eventIndex) => (
            <EventCard
              key={eventIndex}
              event={event}
              dayIndex={dayIndex}
              eventIndex={eventIndex}
            />
          ))}
        </div>
      </div>
    </TabsContent>
  );
};
