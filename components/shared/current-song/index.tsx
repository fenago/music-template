import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { PlayIcon } from "@/components/shared/icon";

const CurrentSong = ({ setShowBottomSheet, song }: any) => {
  return (
    <Pressable
      className="mx-4 bg-background-50 pt-3 rounded-lg overflow-hidden flex flex-col gap-y-3"
      // onPress={() => setShowBottomSheet(true)}
    >
      <HStack space="md" className="ml-3 mr-2 items-center">
        <Image
          source={song.imageUrl}
          alt="image"
          size="none"
          className="h-12 w-12"
        />
        <VStack className="grow">
          <Text className="text-typography-800 font-medium">{song.name}</Text>
          <Text size="sm" className="text-typography-300">
            {song.description}
          </Text>
        </VStack>

        <Pressable className="flex items-center justify-center p-2">
          <Icon as={PlayIcon} size="xl" className="fill-background-950" />
        </Pressable>
      </HStack>

      <Progress value={40} size="md" className="h-0.5">
        <ProgressFilledTrack className="bg-background-950" />
      </Progress>
    </Pressable>
  );
};

export default CurrentSong;
