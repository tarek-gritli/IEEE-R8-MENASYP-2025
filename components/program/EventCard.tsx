import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Clock, MapPin, Users } from "lucide-react";
import { SubItemCard } from "./SubItemCard";
import Link from "next/link";

interface EventCardProps {
  event: ProgramItem;
  dayIndex: number;
  eventIndex: number;
}

export const EventCard = ({ event, dayIndex, eventIndex }: EventCardProps) => {
  const hasSubItems = event.subItems && event.subItems.length > 0;

  if (hasSubItems) {
    return (
      <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
        <Accordion type="single" collapsible>
          <AccordionItem
            value={`item-${dayIndex}-${eventIndex}`}
            className="border-none"
          >
            <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-gray-100 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2 sm:gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex items-center gap-2 text-primary100 sm:min-w-[140px]">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-semibold">{event.time}</span>
                  </div>
                  <div className="text-left">
                    <h3 className="text-gray-900 font-semibold text-base sm:text-lg">
                      {event.title}
                    </h3>
                    {event.description && (
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        {event.locationUrl ? (
                          <Link
                            href={event.locationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary100 hover:text-primary200 text-sm underline cursor-pointer transition-colors"
                          >
                            {event.description}
                          </Link>
                        ) : (
                          <p className="text-gray-600 text-sm">
                            {event.description}
                          </p>
                        )}
                      </div>
                    )}
                    {event.speakers && event.speakers.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <p className="text-gray-600 text-sm">
                          {event.speakers.join(", ")}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 sm:px-6 pb-3 sm:pb-4">
              <div className="sm:ml-[156px] space-y-3">
                {event.subItems!.map((subItem, subIndex) => (
                  <SubItemCard key={subIndex} subItem={subItem} />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
      <div className="px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 text-primary100 sm:min-w-[140px]">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-semibold">{event.time}</span>
          </div>
          <div>
            <h3 className="text-gray-900 font-semibold text-base sm:text-lg">
              {event.title}
            </h3>
            {event.description && (
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-gray-500" />
                {event.locationUrl ? (
                  <a
                    href={event.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary100 hover:text-primary200 text-sm underline cursor-pointer transition-colors"
                  >
                    {event.description}
                  </a>
                ) : (
                  <p className="text-gray-600 text-sm">{event.description}</p>
                )}
              </div>
            )}
            {event.speakers && event.speakers.length > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <Users className="w-4 h-4 text-gray-500" />
                <p className="text-gray-600 text-sm">
                  {event.speakers.join(", ")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
