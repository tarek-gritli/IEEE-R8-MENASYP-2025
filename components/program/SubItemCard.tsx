import { ChevronRight } from "lucide-react";

interface SubItemCardProps {
  subItem: ProgramSubItem;
}

export const SubItemCard = ({ subItem }: SubItemCardProps) => {
  return (
    <div className="bg-white rounded-md p-3 border border-gray-200">
      <div className="flex items-start gap-2">
        {subItem.duration && (
          <span className="text-primary100 text-sm font-medium min-w-[100px]">
            {subItem.duration}
          </span>
        )}
        <div className="flex-1">
          <p className="text-gray-800 text-sm font-medium">{subItem.name}</p>
          {subItem.speakers && subItem.speakers.length > 0 && (
            <div className="mt-2 space-y-1">
              {subItem.speakers.map((speaker, speakerIndex) => (
                <div key={speakerIndex} className="flex items-start gap-2">
                  <ChevronRight className="w-3 h-3 text-gray-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-600 text-xs">{speaker}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
