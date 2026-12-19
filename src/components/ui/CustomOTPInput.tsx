"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

type CustomOTPInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  className?: string;
};

const CustomOTPInput = ({
  value,
  onChange,
  length = 6,
  disabled = false,
  className,
}: CustomOTPInputProps) => {
  const groups = Array.from({ length: Math.ceil(length / 2) }, (_, index) => index);

  return (
    <InputOTP
      maxLength={length}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={className}
    >
      {groups.map((groupIndex) => {
        const startIndex = groupIndex * 2;

        return (
          <div key={groupIndex} className="contents">
            {groupIndex > 0 && <InputOTPSeparator />}

            <InputOTPGroup>
              {Array.from({ length: Math.min(2, length - startIndex) }, (_, index) => (
                <InputOTPSlot key={startIndex + index} index={startIndex + index} />
              ))}
            </InputOTPGroup>
          </div>
        );
      })}
    </InputOTP>
  );
};

export default CustomOTPInput;
