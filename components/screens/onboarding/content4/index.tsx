import React from "react";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { InfoIcon, Icon } from "@/components/ui/icon";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import {
  FormControl,
  FormControlHelper,
  FormControlHelperText,
} from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { useBottomSheetKeyboard } from "@/hooks/useBottomSheetKeyboard";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  
  setSelected?: any;
  inputName?: string;
  setInputName?: any;
}

const Content4 = ({ handleNext, inputName, setInputName }: IContent) => {
  const { handleOnFocus, handleOnBlur } = useBottomSheetKeyboard();
  return (
    <>
      <HStack className="h-1" space="md">
        <Box className="bg-outline-700 w-8 rounded-full" />
        <Box className="bg-outline-200 w-8 rounded-full" />
        <Box className="bg-outline-200 w-8 rounded-full" />
      </HStack>

      <Text className="font-semibold text-typography-900 mt-8" size="2xl">
        What can we call you?
      </Text>

      <FormControl className="w-full">
        <Input className="mb-[10px] mt-[22px] rounded-lg border-outline-100 data-[focus=true]:border-outline-300" size='xl'>
          <InputField
            className="placeholder:text-typography-300"
            placeholder="Example: Johnny Depp"
            value={inputName}
            onChangeText={(text) => setInputName(text)}
            onFocus={handleOnFocus}
            onBlur={handleOnBlur}
          />
        </Input>
        <FormControlHelper className="gap-2">
          <Icon as={InfoIcon} size="md" className="text-background-300" />
          <FormControlHelperText className="text-typography-300" size='lg'>
            This name will appear in your profile section
          </FormControlHelperText>
        </FormControlHelper>
      </FormControl>

      <Button className="w-full mt-12" size="2xl" onPress={handleNext}>
        <ButtonText>Next</ButtonText>
      </Button>
    </>
  );
};

export default Content4;
