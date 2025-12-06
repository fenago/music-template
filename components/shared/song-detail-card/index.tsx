import React from "react";
import { Image } from "@/components/ui/image";
import { Icon, ThreeDotsIcon } from "@/components/ui/icon";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Pressable } from "@/components/ui/pressable";

interface SongDetailCardProps {
  song: any;
  index: number;
  setShowBottomSheet?: (show: boolean) => void;
  setSelectedSongIndex?: (index: number) => void;
}

const SongDetailCard = ({
  song,
  index,
  setShowBottomSheet,
  setSelectedSongIndex,
}: SongDetailCardProps) => {
  return (
    <Pressable
      onPress={() => {
        if (setSelectedSongIndex && setShowBottomSheet) {
          setSelectedSongIndex(index);
          setShowBottomSheet(true);
        }
      }}
      className="w-full flex flex-row items-center gap-x-4"
    >
      <Image
        source={song.imageUrl}
        alt="image"
        size="none"
        className="h-[60px] w-[60px] rounded-lg"
      />
      <VStack className="flex-1">
        <Text
          size="lg"
          className="text-typography-800 font-medium line-clamp-1"
        >
          {song.name}
        </Text>
        <Text className="text-typography-300 line-clamp-1">
          {song.description}
        </Text>
      </VStack>

      <Box className="flex items-center justify-center p-2">
        <Icon
          as={ThreeDotsIcon}
          className="fill-background-300 stroke-background-300"
        />
      </Box>
    </Pressable>
  );
};

export default SongDetailCard;
