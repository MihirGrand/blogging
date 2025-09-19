import React from "react";
import {
  DatePicker,
  DateInput,
  DateSegment,
  Label,
  Button,
  Calendar,
  CalendarGrid,
  CalendarCell,
  Heading,
  Popover,
  Dialog,
  DialogTrigger,
} from "react-aria-components";
import { CalendarDate, parseDate, today, getLocalTimeZone } from "@internationalized/date";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface DatePickerFieldProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  className?: string;
}

export function DatePickerField({ value, onChange, label, className }: DatePickerFieldProps) {
  const handleChange = (date: CalendarDate | null) => {
    if (date && onChange) {
      onChange(date.toString());
    }
  };

  const dateValue = value ? parseDate(value.split("T")[0]) : today(getLocalTimeZone());

  return (
    <DatePicker
      value={dateValue}
      onChange={handleChange}
      className={cn("flex flex-col gap-1", className)}
    >
      {label && <Label className="text-sm font-medium text-gray-700">{label}</Label>}
      <div className="relative">
        <DateInput className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
          {(segment) => (
            <DateSegment
              segment={segment}
              className="px-0.5 tabular-nums text-gray-900 placeholder:text-gray-500 focus:bg-blue-600 focus:text-white rounded outline-none"
            />
          )}
        </DateInput>
        <DialogTrigger>
          <Button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700">
            <CalendarIcon size={16} />
          </Button>
          <Popover className="z-50" placement="bottom start">
            <Dialog className="outline-none p-4 bg-white border border-gray-300 rounded-lg shadow-lg">
              <Calendar>
                <header className="flex items-center justify-between mb-4">
                  <Button slot="previous" className="p-1 text-gray-600 hover:text-gray-900">
                    ‹
                  </Button>
                  <Heading className="text-lg font-semibold text-gray-900" />
                  <Button slot="next" className="p-1 text-gray-600 hover:text-gray-900">
                    ›
                  </Button>
                </header>
                <CalendarGrid className="grid grid-cols-7 gap-1">
                  {(date) => (
                    <CalendarCell
                      date={date}
                      className="w-8 h-8 text-sm flex items-center justify-center rounded hover:bg-blue-100 focus:bg-blue-600 focus:text-white selected:bg-blue-600 selected:text-white text-gray-900"
                    />
                  )}
                </CalendarGrid>
              </Calendar>
            </Dialog>
          </Popover>
        </DialogTrigger>
      </div>
    </DatePicker>
  );
}
