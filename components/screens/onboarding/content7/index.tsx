import React, { useEffect, useState } from "react";
import { Text } from "@/components/ui/text";
import {
  Button,
  ButtonIcon,
  ButtonSpinner,
  ButtonText,
} from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icon";
import { AvatarGroup, Avatar, AvatarImage } from "@/components/ui/avatar";
import { router } from "expo-router";
import colors from "tailwindcss/colors";
import LottieView from "lottie-react-native";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected: Array<{ id: string | number; imgUrl: string }>;
  inputName?: string;
}

const ButtonContent = React.memo(
  ({ status }: { status: "loading" | "waiting" | "success" }) => {
    switch (status) {
      case "loading":
        return <ButtonSpinner color={colors.gray[200]} />;
      case "waiting":
        return (
          // <ButtonIcon
          //   as={CheckIcon}
          //   className="text-background-800"
          //   size="lg"
          // />
          <LottieView
            autoPlay
            loop={false}
            source={require("@/assets/animations/CheckAnimation.json")}
            style={{ width: 150, height: 150 }}
          />
        );
      case "success":
        return <ButtonText>Start Listening</ButtonText>;
    }
  }
);

const Content7 = ({ selected, inputName }: IContent) => {
  const [status, setStatus] = useState<"loading" | "waiting" | "success">(
    "loading"
  );

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setStatus("waiting");
    }, 2000);

    const successTimer = setTimeout(() => {
      setStatus("success");
    }, 3000);

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(successTimer);
    };
  }, []);

  return (
    <>
      <AvatarGroup className="flex-row ml-2.5">
        {selected.map((item: any) => (
          <Avatar className="h-11 w-11 border border-outline-300" key={item.id}>
            <AvatarImage source={item.imgUrl} alt="avatar" />
          </Avatar>
        ))}
      </AvatarGroup>

      <Text className="font-semibold text-typography-900 mt-6" size="2xl">
        Hey {inputName},{"\n"}These are such great picks!
      </Text>

      <Text className="text-typography-300 mt-2" size="lg">
        Please wait a few seconds while we are setting up your home feed
      </Text>

      <Button
        className="w-full mt-12"
        size="2xl"
        onPress={
          status === "success" ? () => router.replace("/home") : undefined
        }
        // onPress={() => {
        //   router.replace("/home");
        // }}
      >
        <ButtonContent status={status} />
      </Button>
    </>
  );
};

export default Content7;
