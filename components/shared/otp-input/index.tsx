import React from "react";
import { StyleSheet, Keyboard } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { Box } from "@/components/ui/box";
import { useBottomSheetKeyboard } from "@/hooks/useBottomSheetKeyboard";

interface OTPInputProps {
  onChange: (otp: string) => void;
}
export const OTPInput = ({ onChange }: OTPInputProps) => {
  const { handleOnFocus, handleOnBlur } = useBottomSheetKeyboard();
  return (
    <Box>
      <OtpInput
        numberOfDigits={4}
        type="numeric"
        placeholder="-"
        theme={{
          containerStyle: styles.container,
          pinCodeContainerStyle: styles.pinCodeContainer,
          pinCodeTextStyle: styles.pinCodeText,
          placeholderTextStyle: styles.placeholderText,
          focusStickStyle: styles.focusStick,
          focusedPinCodeContainerStyle: styles.focusedPinCodeContainer,
        }}
        onFilled={(text) => {
          onChange(text);
        }}
        blurOnFilled={true}
        onBlur={() => {
          handleOnBlur();
          Keyboard.dismiss();
        }}
        onFocus={handleOnFocus}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
  },
  pinCodeContainer: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderColor: "#414141",
    width: 44,
    height: 44,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  pinCodeText: {
    fontSize: 18,
    color: "#F5F5F5",
    fontWeight: "400",
  },
  focusStick: {
    backgroundColor: "#737373",
  },
  placeholderText: {
    color: "#737373",
  },
  focusedPinCodeContainer: {
    borderColor: "#F9F9F9",
  },
});
