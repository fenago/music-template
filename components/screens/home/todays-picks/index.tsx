import React from "react";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Box } from "@/components/ui/box";
import { ScrollView } from "@/components/ui/scroll-view";
import { ImageBackground } from "@/components/ui/image-background";
import Animated, { FadeInRight } from "react-native-reanimated";

const TodaysPicks = ({ picksList }: any) => {
  return (
    <VStack space="md">
      <Text className="font-medium text-typography-950 px-4" size="2xl">
        Todays picks for you
      </Text>
      <ScrollView
        horizontal
        contentContainerClassName="gap-2.5 px-4"
        showsHorizontalScrollIndicator={false}
      >
        {picksList.map((item: any, index: number) => {
          return (
            <Animated.View
              key={item.id}
              entering={FadeInRight.delay((index + 1) * 150)}
            >
              <Box className="items-center justify-center w-[210px] h-[280px] rounded-2xl overflow-hidden">
                <ImageBackground
                  source={item.imageUrl}
                  alt="image"
                  resizeMode="cover"
                  className="w-full h-full absolute top-0 left-0"
                  blurRadius={15}
                />
                <VStack className="items-center">
                  <Image
                    source={item.imageUrl}
                    alt="image"
                    size="none"
                    className="h-40 w-40 rounded-full"
                  />

                  <Text
                    size="xl"
                    className="text-typography-800 font-medium mt-6"
                  >
                    {item.label}
                  </Text>
                  <Text className="text-typography-600 mt-1">
                    {item.subLabel}
                  </Text>
                </VStack>
              </Box>
            </Animated.View>
          );
        })}
      </ScrollView>
    </VStack>
  );
};

export default TodaysPicks;
