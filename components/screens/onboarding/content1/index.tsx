import React from "react";
import { Text } from "@/components/ui/text";
import { Button, ButtonText, ButtonGroup } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { MailIcon } from "@/components/ui/icon";
import { View } from "@/components/ui/view";
import { Input, InputSlot, InputIcon, InputField } from "@/components/ui/input";
import { useBottomSheetKeyboard } from "@/hooks/useBottomSheetKeyboard";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  setSelected?: any;
}

const Content1 = ({ handleNext }: IContent) => {
  const { handleOnFocus, handleOnBlur } = useBottomSheetKeyboard();

  return (
    <>
      <Text className="font-semibold text-typography-900" size="2xl">
        Log in / Sign up
      </Text>
      <Text className="text-typography-300 mt-3.5" size="lg">
        Lorem ipsum dolor sit amet consectetur. A eu eu tincidunt pulvinar nunc
        diam nunc sapien.
      </Text>
      <Input
        className="my-6 rounded-lg border-outline-100 data-[focus=true]:border-outline-300"
        size="xl"
      >
        <InputSlot className="pl-3">
          <InputIcon as={MailIcon} />
        </InputSlot>
        <InputField
          autoCapitalize="none"
          placeholder="Your email"
          onFocus={handleOnFocus}
          onBlur={handleOnBlur}
        />
      </Input>
      <Button className="w-full" size="2xl" onPress={handleNext}>
        <ButtonText>Continue with email</ButtonText>
      </Button>

      <HStack className="items-center my-8" space="sm">
        <View className="flex-1 h-[1px] bg-outline-200" />
        <Text className="text-typography-300">or</Text>
        <View className="flex-1 h-[1px] bg-outline-200" />
      </HStack>

      <ButtonGroup space="lg" className="w-full">
        <Button size="2xl" action="secondary">
          <ButtonText>Continue with Google</ButtonText>
        </Button>
        <Button size="2xl" action="secondary">
          <ButtonText>Continue with Apple</ButtonText>
        </Button>
      </ButtonGroup>
    </>
  );
};

export default Content1;
