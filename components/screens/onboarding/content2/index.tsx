import React, { useState, useEffect } from "react";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { OTPInput } from "@/components/shared/otp-input";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  setSelected?: any;
}

const Content2 = ({ handleNext }: IContent) => {
  const [time, setTime] = useState(15);
  const [otp, setOtp] = useState("0");

  useEffect(() => {
    if (time > 0) {
      const interval = setInterval(() => {
        setTime((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <>
      <Text className="font-semibold text-typography-900" size="2xl">
        We’ve send you a code
      </Text>
      <Text className="text-typography-300 mt-3.5 mb-6" size="lg">
        Lorem ipsum dolor sit amet consectetur. A eu eu tincidunt pulvinar nunc
        diam nunc sapien.
      </Text>

      <OTPInput onChange={(otp) => setOtp(otp)} />

      <Text className="text-typography-500 self-center mb-12 mt-5" size="sm">
        Resend OTP in&nbsp;
        <Text className="text-typography-700" size="sm">
          {time}s..
        </Text>
      </Text>

      <Button
        className="w-full"
        size="2xl"
        onPress={handleNext}
        isDisabled={otp.length !== 4}
      >
        <ButtonText>Next</ButtonText>
      </Button>
    </>
  );
};

export default Content2;
