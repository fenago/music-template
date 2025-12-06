import React, { useEffect, useState } from "react";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import {
  ChevronDownIcon,
  Icon,
  RepeatIcon,
  FavouriteIcon,
} from "@/components/ui/icon";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { VStack } from "@/components/ui/vstack";
import { PlayIcon } from "@/components/shared/icon";
import {
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
} from "@/components/ui/slider";
import { ShuffleIcon, SkipForward, SkipBack, Pause } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { usePlayer } from "@/hooks/usePlayer";

const formatTime = (millis: number) => {
  const minutes = Math.floor(millis / 60000);
  const seconds = Math.floor((millis / 1000) % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export default function PlaySong({ song, onNext, onPrevious }: any) {
  const { isPlaying, position, duration, loadMusic, toggleMusic, stopMusic } =
    usePlayer();

  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const initMusic = async () => {
      // Stop any existing music first and wait for it to complete
      await stopMusic();
      // Then load the new music
      await loadMusic(song);
    };

    initMusic();

    return () => {
      stopMusic();
    };
  }, [song]);

  return (
    <>
      <Box className="w-full aspect-square pt-4 pb-5">
        <Image
          // source={song.imageUrl}
          source={require("@/assets/images/home/song-image.png")}
          className="rounded-lg"
          alt="image"
          size="full"
        />
      </Box>

      <HStack className="justify-between" space="lg">
        <VStack space="xs" className="flex-1">
          <Text className="text-typography-800 font-medium" size="2xl">
            {song.name}
          </Text>
          <Text size="lg" className="text-typography-300">
            {song.description}
          </Text>
        </VStack>

        <Pressable
          className="p-2"
          onPress={() => {
            setIsLiked(!isLiked);
          }}
        >
          <Icon
            as={FavouriteIcon}
            size="xl"
            className={`${
              isLiked ? "fill-red-600 text-red-600" : "text-background-500"
            }`}
          />
        </Pressable>
      </HStack>

      <VStack space="xs" className="my-6 px-1">
        <Slider value={position} maxValue={duration < 1 ? 1 : duration}>
          <SliderTrack>
            <SliderFilledTrack className="bg-background-950" />
          </SliderTrack>
          <SliderThumb className="h-4 w-4 bg-background-950" />
        </Slider>
        <HStack className="justify-between mt-1">
          <Text size="sm" className="text-typography-300">
            {formatTime(position)}
          </Text>
          <Text size="sm" className="text-typography-300">
            {formatTime(duration)}
          </Text>
        </HStack>
      </VStack>

      <HStack className="justify-between items-center">
        <Icon as={ShuffleIcon} className="h-7 w-7" />
        <Pressable className="p-1" onPress={onPrevious}>
          <Icon as={SkipBack} className="fill-typography-950 h-7 w-7" />
        </Pressable>
        <Pressable
          className="h-[50px] w-[50px] rounded-full bg-typography-950 items-center justify-center"
          onPress={toggleMusic}
        >
          <Icon
            as={isPlaying ? Pause : PlayIcon}
            className="fill-typography-0 text-typography-0 h-7 w-7"
          />
        </Pressable>
        <Pressable className="p-1" onPress={onNext}>
          <Icon as={SkipForward} className="fill-typography-950 h-7 w-7" />
        </Pressable>
        <Pressable className="p-1">
          <Icon as={RepeatIcon} className="h-7 w-7" />
        </Pressable>
      </HStack>

      <VStack space="md" className="p-4 rounded-2xl bg-background-50 mt-6 mb-3">
        <HStack className="justify-between">
          <Text size="xl" className="font-medium text-typography-900">
            Lyrics
          </Text>
          <Icon
            as={ChevronDownIcon}
            size="xl"
            className="text-background-800"
          />
        </HStack>

        <Text
          size="2xl"
          className="line-clamp-3 text-typography-400 font-medium"
        >
          When I get older losing my hair Many years from now Will you still be
          sending me a Valentine Birthday greetings bottle of wine If I'd been
          out till quarter to three Would you lock the door Will you still need
          me, will you still feed me When I'm sixty-four
        </Text>
      </VStack>
    </>
  );
}
