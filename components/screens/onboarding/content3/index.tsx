import React from "react";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { CheckIcon, Icon } from "@/components/ui/icon";
import { Center } from "@/components/ui/center";
import LottieView from "lottie-react-native";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  setSelected?: any;
}

const Content3 = ({ handleNext }: IContent) => {
  return (
    <>
      <Center className="w-[56px] h-[56px]">
        {/* <Icon as={CheckIcon} className="h-8 w-8 text-background-600" /> */}
        <LottieView
          autoPlay
          loop={false}
          source={require("@/assets/animations/CheckWithBackground.json")}
          style={{ width: 100, height: 100 }}
        />
      </Center>
      <Text className="font-semibold text-typography-900 mt-[20px]" size="3xl">
        Welcome Aboard!
      </Text>

      <Text className="text-typography-300 mt-2" size="lg">
        We have successfully verified your email and created an account!
      </Text>

      <Button className="w-full mt-12" size="2xl" onPress={handleNext}>
        <ButtonText>Next</ButtonText>
      </Button>
    </>
  );
};

export default Content3;
