import React, { useState, useEffect, useRef } from "react";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { ScrollView } from "@/components/ui/scroll-view";
import Tabs from "@/components/shared/top-tabs";
import TodaysPicks from "@/components/screens/home/todays-picks";
import SongDetailCard from "@/components/shared/song-detail-card";
import SubHeading from "@/components/shared/sub-heading";
import ArtistCard from "@/components/screens/home/artist-card";
import CurrentSong from "@/components/shared/current-song";
import RenderSongBottomSheet from "@/components/screens/home/render-song-bottomsheet";
import { Audio } from "expo-av";
import {
  TopTabsList,
  TodaysPickList,
  SongsList,
  PlayList,
  ArtistsList,
  RadioList,
} from "@/data/screens/home";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import AlbumCard from "@/components/shared/album-card";
import { useChildVisibility } from "@/hooks/useChildVisibility";

export default function Home() {
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const [childRefs, setChildRefs] = useState([
    { ref: useRef(null), isVisible: false },
    { ref: useRef(null), isVisible: false },
    { ref: useRef(null), isVisible: false },
  ]);
  const { handleScroll } = useChildVisibility({
    scrollViewRef,
    childRefs,
    setChildRefs,
  });

  const setupAudio = async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        shouldDuckAndroid: true,
      });
      // console.log("Audio mode set successfully");
    } catch (error) {
      console.error("Error setting audio mode:", error);
    }
  };

  useEffect(() => {
    const initializeAudio = async () => {
      try {
        // Setting up audio...
        await setupAudio();
      } catch (error) {
        console.error(
          "Error in audio setup/initialization or while loading song:",
          error
        );
      }
    };
    initializeAudio();
  }, []);

  return (
    <VStack className="flex-1 pt-safe bg-background-0">
      <ScrollView
        contentContainerClassName="grow pb-5"
        showsVerticalScrollIndicator={false}
        ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <Text
          size="3xl"
          className="font-medium text-typography-900 px-4 pt-4 pb-1"
        >
          Good Morning John
        </Text>
        <Text size="xl" className="text-typography-600 px-4">
          Have a nice day!
        </Text>

        <Tabs tabsList={TopTabsList} className="my-6" />

        <TodaysPicks picksList={TodaysPickList} />

        <SubHeading heading="Your favorites" />
        <VStack space="md" className="px-4">
          {SongsList.map((song: any, index: number) => {
            return (
              <Animated.View
                entering={FadeInDown.delay(300 + index * 100).damping(12)}
                key={song.id}
              >
                <SongDetailCard
                  song={song}
                  index={index}
                  setShowBottomSheet={setShowBottomSheet}
                  setSelectedSongIndex={setSelectedSongIndex}
                />
              </Animated.View>
            );
          })}
        </VStack>

        <SubHeading heading="Playlist for you" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2.5 px-4"
          ref={childRefs[0].ref}
        >
          {childRefs[0].isVisible &&
            PlayList.map((album: any, index: number) => {
              return (
                <Animated.View
                  key={album.id}
                  entering={FadeInRight.delay(100 + index * 100).damping(12)}
                >
                  <AlbumCard album={album} />
                </Animated.View>
              );
            })}
        </ScrollView>

        <SubHeading heading="Artists" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 px-4"
          ref={childRefs[1].ref}
        >
          {childRefs[1].isVisible &&
            ArtistsList.map((artist: any, index: number) => {
              return (
                <Animated.View
                  key={artist.id}
                  entering={FadeInRight.delay(150 + index * 100).damping(12)}
                >
                  <ArtistCard artist={artist} />
                </Animated.View>
              );
            })}
        </ScrollView>

        <SubHeading heading="Radio for you" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2.5 px-4"
          ref={childRefs[2].ref}
        >
          {childRefs[1].isVisible &&
            RadioList.map((album: any, index: number) => {
              return (
                <Animated.View
                  key={album.id}
                  entering={FadeInRight.delay(200 + index * 100)}
                >
                  <AlbumCard album={album} />
                </Animated.View>
              );
            })}
        </ScrollView>
      </ScrollView>

      {/* <CurrentSong
        setShowBottomSheet={setShowBottomSheet}
        song={SongsList[selectedSongIndex]}
      /> */}
      {/* don't remove this <CurrentSong /> component */}

      <RenderSongBottomSheet
        showBottomSheet={showBottomSheet}
        setShowBottomSheet={setShowBottomSheet}
        songsList={SongsList}
        selectedSongIndex={selectedSongIndex}
        setSelectedSongIndex={setSelectedSongIndex}
      />
    </VStack>
  );
}
