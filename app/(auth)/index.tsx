import ContentRenderer from "@/components/screens/onboarding/content-renderer";
import Content1 from "@/components/screens/onboarding/content1";
import Content2 from "@/components/screens/onboarding/content2";
import Content3 from "@/components/screens/onboarding/content3";
import Content4 from "@/components/screens/onboarding/content4";
import Content5 from "@/components/screens/onboarding/content5";
import Content6 from "@/components/screens/onboarding/content6";
import Content7 from "@/components/screens/onboarding/content7";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDragIndicator,
} from "@/components/shared/bottom-sheet";
import BottomSheetKeyboardAwareScrollView from "@/components/shared/bottom-sheet/BottomSheetKeyboardAwareScrollView";
import { LinearGradient } from "@/components/shared/linear-gradient";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { ImageBackground } from "@/components/ui/image-background";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React, { useEffect, useState } from "react";
import { Dimensions, Easing } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const contentArray = [
  Content1,
  Content2,
  Content3,
  Content4,
  Content5,
  Content6,
  Content7,
];

export default function Index() {
  const insets = useSafeAreaInsets();
  const windowHeight = Dimensions.get("window").height;
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [currentContent, setCurrentContent] = useState(1);
  const [contentHeight, setContentHeight] = useState(0);
  const [percentageHeight, setPercentageHeight] = useState(100);
  const [selected, setSelected] = useState([]);
  const [inputName, setInputName] = useState("");

  const handleNext = () => {
    setCurrentContent((prev) => prev + 1);
  };

  useEffect(() => {
    if (contentHeight) {
      const percentage = (contentHeight / (windowHeight - insets.top)) * 100;
      setPercentageHeight(percentage);
    }
  }, [contentHeight]);

  return (
    <Box className="flex-1 relative bg-background-0">
      <ImageBackground
        source={require("@/assets/images/onboarding/bg-welcome.png")}
        resizeMode="cover"
        className="w-full h-full absolute top-0 left-0"
      />
      <LinearGradient
        colors={[
          "rgba(0,0,0,0.9)",
          "rgba(0,0,0,0.3)", //transparent from center
          "rgba(0,0,0,1)",
        ]}
        locations={[0.05, 0.45, 0.8]}
        start={[0, 0]}
        end={[0, 1]}
        className="absolute top-0 left-0 w-full h-full"
      />
      <VStack className="w-full justify-between flex-1 ios:mb-[51px] mb-[31px] mt-[26%] px-4">
        <HStack space="md" className="items-center justify-center w-full">
          <Image
            source={require("@/assets/images/onboarding/reverb-pic.png")}
            alt="logo"
            size="none"
            className="w-[34px] h-[34px]"
          />
          <Text className="text-[27px] text-background-950 font-gilroy font-bold">
            Reverb
          </Text>
        </HStack>

        <VStack className="gap-9 w-full">
          <Text className="text-typography-950 font-medium" size="6xl">
            Discover Millions of songs for you Music Taste
          </Text>

          <Button
            className="w-full"
            size="2xl"
            onPress={() => setShowBottomSheet(true)}
          >
            <ButtonText>Login / Sign up</ButtonText>
          </Button>
        </VStack>
      </VStack>

      <BottomSheet
        isOpen={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
        enableDynamicSizing={true}
        snapPoints={[`90%`]}
        maxDynamicContentSize={windowHeight - insets.top}
        // enableOverDrag={false}
        backgroundStyle={{
          backgroundColor: "#121212",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderWidth: 1,
          borderColor: "#272624",
        }}
        android_keyboardInputMode="adjustResize"
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        handleComponent={() => {
          return (
            <BottomSheetDragIndicator
              className=""
              indicatorStyle={{
                backgroundColor: "rgba(83, 82, 82, 1)",
                width: 64,
              }}
            />
          );
        }}
      >
        <BottomSheetContent>
          <BottomSheetKeyboardAwareScrollView
            className="bg-background-0 px-5 pt-4 pb-7 ios:pb-10"
            showsVerticalScrollIndicator={false}
            contentContainerClassName="pb-10"
            disableScrollOnKeyboardHide
          >
            <ContentRenderer
              contentArray={contentArray}
              currentContent={currentContent}
              handleNext={handleNext}
              setShowBottomSheet={setShowBottomSheet}
              selected={selected}
              setSelected={setSelected}
              inputName={inputName}
              setInputName={setInputName}
              setContentHeight={setContentHeight}
              windowHeight={windowHeight}
              insets={insets}
            />
          </BottomSheetKeyboardAwareScrollView>
        </BottomSheetContent>
      </BottomSheet>
    </Box>
  );
}
