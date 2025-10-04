/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ICONS } from 'apps/web/src/Categories/constants/icons';

const CustomSelect = ({ field, form, options, ...props }: any) => {
  const currentValue = field.value;

  const IconSelected = options.filter((option:any) => option.value === field.value).map((option:any) => {
    const Icon: React.ElementType | any = ICONS.find(icon => icon[0] === (option.icon ? option.icon : 'Scan'))?.[1];
    return (
      <Icon key={option.value} className="h-6 w-6" />
    )
  })

  return (
    <Select
      value={currentValue}
      onValueChange={(value) => {
        form.setFieldValue(field.name, value);
      }}
      onOpenChange={(open) => {
        if (!open) {
          form.setFieldTouched(field.name, true);
        }
      }}
    >
      <SelectTrigger className={`bg-[#040F10EE] border border-[#cdfeec] text-[#cdfeec] ${props.className || ''}`}>
        <SelectValue placeholder={props.placeholder || "Select an option"}>
          {IconSelected}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option:any) => {
          const Icon: React.ElementType | any = ICONS.find(icon => icon[0] === option.icon)?.[1];
          return (
            <SelectItem key={option.value} value={option.value}>
              <div className="flex items-center gap-2">
                {Icon && <Icon className="h-6 w-6" />}
                {option.label}
              </div>
            </SelectItem>
          )
        })}
      </SelectContent>
    </Select>
  );
};

export default CustomSelect;
