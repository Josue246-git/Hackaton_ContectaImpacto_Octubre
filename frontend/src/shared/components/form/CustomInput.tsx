/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { Input } from '@/components/ui/input';

const CustomInput = ({ field, form, onPasswordChange, startContent, endContent, isInvalid, errorMessage, ...props }: any) => {
  const handleChange = (e: any) => {
    form.setFieldValue(field.name, e.target.value);
    if (onPasswordChange) {
      onPasswordChange(e.target.value);
    }
  };
  return (
    <div className="relative">
      {startContent && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground z-10">
          {startContent}
        </div>
      )}
      <Input
        {...field}
        {...props}
        onChange={handleChange}
        onBlur={() => {
          form.setFieldTouched(field.name, true);
        }}
        className={startContent ? "pl-10" : ""}
      />
      {endContent && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10">
          {endContent}
        </div>
      )}
      {isInvalid && errorMessage && (
        <p className="text-sm text-destructive mt-1">{errorMessage}</p>
      )}
    </div>
  );
};

export default CustomInput;
