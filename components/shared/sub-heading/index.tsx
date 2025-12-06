import React from "react";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";

const SubHeading = ({ heading, className, buttonClassName }: any) => {
  return (
    <HStack space="lg" className={`px-4 mt-6 mb-3 ${className} items-center`}>
      <Text className="text-typography-950 font-medium grow" size="2xl">
        {heading}
      </Text>
      <Button
        className={`px-3 ${buttonClassName}`}
        variant="link"
        action="secondary"
      >
        <ButtonText>View all</ButtonText>
      </Button>
    </HStack>
  );
};

export default SubHeading;
