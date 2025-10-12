'use client';

import { ComponentProps, useState } from 'react';
import { format, isValid } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

import { CustomFormInput } from './ui/CustomFormInput';

type Props = ComponentProps<typeof DayPicker> & {
  value?: Date | string;
  onChange?: (date?: string) => void;
};

export function DatePicker({ value, onChange, className }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger>
        <CustomFormInput
          label='Birth Date'
          readOnly
          value={value ? format(new Date(value), 'dd/MM/yyyy') : undefined}
        />
      </PopoverTrigger>

      <PopoverContent className='flex h-fit w-auto flex-col space-y-2 px-6 py-2 dark:bg-zinc-900'>
        <DayPicker
          mode='single'
          showOutsideDays={false}
          captionLayout='dropdown'
          selected={value ? new Date(value) : undefined}
          onSelect={(date) => {
            if (date && isValid(date)) {
              onChange?.(format(date, 'yyyy-MM-dd'));
            } else {
              onChange?.(undefined);
            }
            setIsOpen(false);
          }}
          className={cn('p-3', className)}
          classNames={{
            nav: 'space-x-1 flex items-center z-[99]',
            button_next:
              'h-6 w-6 bg-transparent p-0 opacity-50 hover:opacity-100 z-5 absolute -right-8 top-0',
            button_previous:
              'h-6 w-6 bg-red p-0 opacity-50 hover:opacity-100 absolute -left-6 top-0',
            weekdays: 'flex gap-1',
            weekday: 'text-gray-400 rounded-2xl w-6 font-normal text-[0.8rem]',
            week: 'flex w-full mt-2 gap-1 ',
            day: 'flex items-center justify-center h-6 w-6 rounded-md p-0 font-normal aria-selected:opacity-100 h-6 w-6 text-center text-sm p-0 relative',
            selected:
              'bg-blue-300 flex items-center justify-center text-primary-foreground hover:bg-blue-400 hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
            outside: 'opacity-40 ',
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
