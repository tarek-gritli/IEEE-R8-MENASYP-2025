"use client";

import { programSchedule } from "@/data/program";
import { Tabs, TabsList } from "@/components/ui/tabs";
import { DayTab } from "./DayTab";
import { DayContent } from "./DayContent";

const Schedule = () => {
  return (
    <div
      id="schedule"
      className="bg-dark min-h-screen flex flex-col py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold text-center mb-8 sm:mb-12">
          Event Schedule
        </h1>

        <Tabs defaultValue="day1" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-primary100">
            <DayTab value="day1" dayNumber={1} />
            <DayTab value="day2" dayNumber={2} />
            <DayTab value="day3" dayNumber={3} />
          </TabsList>

          {programSchedule.map((day, dayIndex) => (
            <DayContent key={dayIndex} day={day} dayIndex={dayIndex} />
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Schedule;
