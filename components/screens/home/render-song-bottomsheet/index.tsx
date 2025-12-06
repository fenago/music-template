import React, { useMemo } from "react";
import { Dimensions } from "react-native";
import {
  BottomSheet,
  BottomSheetDragIndicator,
  BottomSheetContent,
  BottomSheetScrollView,
} from "@/components/shared/bottom-sheet";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronDownIcon, Icon, ThreeDotsIcon } from "@/components/ui/icon";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { VStack } from "@/components/ui/vstack";
import SongDetailCard from "@/components/shared/song-detail-card";
import PlaySong from "@/components/screens/home/play-song";

const nextSongsList = [
  {
    id: 1,
    name: "Any Day",
    description: "Riz Ahmed, Jay Sean",
    imageUrl: require("@/assets/images/home/song1.png"),
  },
  {
    id: 2,
    name: "Deep Revetence (feet. Nipsey Hussle)",
    description: "Bid Sean,  Nipsey Hussle",
    imageUrl: require("@/assets/images/home/song2.png"),
  },
];

interface RenderSongBottomSheetProps {
  showBottomSheet: boolean;
  setShowBottomSheet: (show: boolean) => void;
  songsList: any[];
  selectedSongIndex: number;
  setSelectedSongIndex: (index: number) => void;
}

export default function RenderSongBottomSheet({
  showBottomSheet,
  setShowBottomSheet,
  songsList,
  selectedSongIndex,
  setSelectedSongIndex,
}: RenderSongBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const windowHeight = Dimensions.get("window").height;

  // Calculate percentageHeight only when `windowHeight` or `insets.top` changes
  const percentageHeight = useMemo(() => {
    return windowHeight > 0
      ? ((windowHeight - insets.top) / windowHeight) * 100
      : 100;
  }, [windowHeight, insets.top]);

  const handleNext = () => {
    setSelectedSongIndex(
      //@ts-ignore
      (prevSongIndex: number) => (prevSongIndex + 1) % songsList.length
    );
  };

  const handlePrevious = () => {
    setSelectedSongIndex(
      //@ts-ignore
      (prevSongIndex: number) =>
        (prevSongIndex - 1 + songsList.length) % songsList.length
    );
  };

  return (
    <BottomSheet
      isOpen={showBottomSheet}
      onClose={() => setShowBottomSheet(false)}
      enableDynamicSizing={false}
      enableOverDrag={false}
      snapPoints={[`${percentageHeight}%`]}
      backgroundStyle={{
        backgroundColor: "#121212",
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        borderWidth: 1,
        borderColor: "#272624",
      }}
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
      <BottomSheetContent className="bg-background-0 items-start px-4 pt-2 pb-7 ios:pb-10">
        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerClassName=""
        >
          <HStack className="justify-between">
            <Pressable onPress={() => setShowBottomSheet(false)}>
              <Icon
                as={ChevronDownIcon}
                className="text-background-800 h-7 w-7"
              />
            </Pressable>
            <Icon as={ThreeDotsIcon} className="text-background-800 h-7 w-7" />
          </HStack>

          <PlaySong
            songs={songsList}
            song={songsList[selectedSongIndex]}
            onNext={handleNext}
            onPrevious={handlePrevious}
            currentSongIndex={selectedSongIndex}
            totalSongs={songsList.length}
            showBottomSheet={showBottomSheet}
          />

          <VStack space="md" className="p-4 rounded-2xl bg-background-50">
            <HStack className="justify-between">
              <Text className="font-medium text-typography-900" size="xl">
                Next in queue
              </Text>
              <Icon
                as={ChevronDownIcon}
                size="xl"
                className="text-background-800"
              />
            </HStack>
            <VStack space="md">
              {nextSongsList.map((song: any, index: number) => {
                return (
                  <SongDetailCard song={song} index={index} key={song.id} />
                );
              })}
            </VStack>
          </VStack>

          <VStack space="md" className="p-4 rounded-2xl bg-background-50 my-3">
            <HStack className="justify-between">
              <Text className="font-medium text-typography-900" size="xl">
                About the artist
              </Text>
              <Icon
                as={ChevronDownIcon}
                size="xl"
                className="text-background-800"
              />
            </HStack>

            <HStack space="md" className="items-center">
              <Image
                source={require("@/assets/images/home/image.png")}
                className="rounded-lg"
                alt="image"
                size="lg"
              />
              <VStack space="xs" className="flex-1 justify-center">
                <Text size="lg" className="font-medium text-typography-600">
                  The Beatles
                </Text>
                <Text className="line-clamp-3 text-typography-400" size="md">
                  The Beatles were a groundbreaking British rock band formed in
                  Liverpool in 1960. The group consisted of four members: John
                  Lennon, Paul McCartney, George Harrison, and Ringo Starr.
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </BottomSheetScrollView>
      </BottomSheetContent>
    </BottomSheet>
  );
}
