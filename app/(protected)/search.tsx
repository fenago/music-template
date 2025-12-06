import React from "react";
import { VStack } from "@/components/ui/vstack";
import { ScrollView } from "@/components/ui/scroll-view";
import { Input, InputSlot, InputIcon, InputField } from "@/components/ui/input";
import { SearchIcon } from "@/components/ui/icon";
import SubHeading from "@/components/shared/sub-heading";
import SongDetailCard from "@/components/shared/song-detail-card";
import { SongsList, PlayList } from "@/data/screens/search";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import { Box } from "@/components/ui/box";
import AlbumCard from "@/components/shared/album-card";

export default function Search() {
  const AnimatedBox = Animated.createAnimatedComponent(Box);
  return (
    <VStack className="bg-background-0 flex-1 pt-safe">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Input
          className="mt-6 mx-4 bg-background-50 rounded-lg border-0"
          size="xl"
        >
          <InputField placeholder="Search" />
          <InputSlot className="pr-3">
            <InputIcon as={SearchIcon} />
          </InputSlot>
        </Input>

        <SubHeading heading="Your recent Search" />
        <VStack space="md" className="px-4">
          {SongsList.map((song: any, index: number) => {
            return (
              <AnimatedBox
                entering={FadeInDown.delay(index * 100).damping(12)}
                key={song.id}
              >
                <SongDetailCard song={song} index={index} />
              </AnimatedBox>
            );
          })}
        </VStack>

        <SubHeading heading="Discover something new" buttonClassName="hidden" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2.5 px-4"
        >
          {PlayList.map((album: any, index: number) => {
            return (
              <Animated.View
                key={album.id}
                entering={FadeInRight.delay(300 + index * 100)}
              >
                <AlbumCard key={album.id} album={album} />
              </Animated.View>
            );
          })}
        </ScrollView>
      </ScrollView>
    </VStack>
  );
}
