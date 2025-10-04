/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { Textarea } from '@/components/ui/textarea';

const CustomTextArea = ({ field, form, ...props }: any) => {
  const handleChange = (e: any) => {
    form.setFieldValue(field.name, e.target.value);
  };
  return (
    <Textarea
      {...field}
      {...props}
      onChange={handleChange}
      onBlur={() => {
        form.setFieldTouched(field.name, true);
      }}
      className={`text-[#cdfeec] placeholder:text-[#cdfeec90] bg-[#040F10EE] border border-[#cdfeec] ${props.className || ''}`}
    />
  );
};

export default CustomTextArea;