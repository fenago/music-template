import React, { useState } from "react";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { CheckIcon, SearchIcon, Icon } from "@/components/ui/icon";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Grid, GridItem } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";
import { Pressable } from "@/components/ui/pressable";
import { View } from "@/components/ui/view";
import { ArtistsList } from "@/data/screens/onboarding";
import { BottomSheetScrollView } from "@/components/shared/bottom-sheet";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  setSelected?: any;
}

const Content5 = ({ handleNext, setSelected }: IContent) => {
  const [artists, setArtists] = useState(
    ArtistsList.map((artist) => ({ ...artist, isSelected: false }))
  );

  const handleSelectArtist = (id: number) => {
    setArtists(
      artists.map((artist) =>
        artist.id === id
          ? { ...artist, isSelected: !artist.isSelected }
          : artist
      )
    );
  };

  const updateSelectedArtists = (artist: (typeof artists)[0]) => {
    setSelected((prev: any) => {
      const exists = prev.find((item: any) => item.id === artist.id);
      if (exists) {
        // Remove if exists
        return prev.filter((item: any) => item.id !== artist.id);
      } else {
        // Add if doesn't exist
        return [...prev, artist];
      }
    });
  };

  return (
    <>
      {/* Fixed Header */}
      <View className="flex-none">
        <HStack className="h-1" space="md">
          <Box className="bg-outline-700 w-8 rounded-full" />
          <Box className="bg-outline-700 w-8 rounded-full" />
          <Box className="bg-outline-200 w-8 rounded-full" />
        </HStack>

        <HStack className="justify-between items-center w-full mt-6">
          <Text className="font-semibold text-typography-900" size="2xl">
            Pick 3 artist you like
          </Text>
          <Button
            className="px-4 py-2"
            size="md"
            action="secondary"
            variant="link"
          >
            <ButtonText>Skip</ButtonText>
          </Button>
        </HStack>

        <Text className="text-typography-300 mt-2 mb-7" size="lg">
          Lorem ipsum dolor sit amet consectetur. A eu eu tincidunt.
        </Text>

        <Input className="border-0 bg-background-50 rounded-lg mb-7" size="xl">
          <InputField placeholder="Search" />
          <InputSlot className="pr-3">
            <InputIcon as={SearchIcon} />
          </InputSlot>
        </Input>
      </View>

      {/* Scrollable Content */}
      <BottomSheetScrollView
        className="h-[50vh]"
        showsVerticalScrollIndicator={false}
      >
        <Grid
          className=""
          _extra={{
            className: "grid-cols-3",
          }}
        >
          {artists.map((artist) => (
            <GridItem
              key={artist.id}
              className="items-center"
              _extra={{
                className: "col-span-1",
              }}
            >
              <Pressable
                onPress={() => {
                  handleSelectArtist(artist.id);
                  updateSelectedArtists(artist);
                }}
                className="items-center justify-center gap-2.5 w-full flex-1 px-1 py-2"
              >
                <Image
                  source={artist.imgUrl}
                  alt={"image"}
                  size="none"
                  className={`
                    w-full aspect-square rounded-full
                    ${
                      artist.isSelected
                        ? "border-2 border-[#282FB1] p-0"
                        : "p-0.5"
                    }
                  `}
                />
                {artist.isSelected && (
                  <Box className="absolute top-3 right-3 bg-primary-500 rounded-full p-1 h-6 w-6">
                    <Icon as={CheckIcon} size='sm' />
                  </Box>
                )}

                <Text className="text-typography-800 font-medium">
                  {artist.name}
                </Text>
              </Pressable>
            </GridItem>
          ))}
        </Grid>
      </BottomSheetScrollView>

      {/* Fixed Footer */}
      <View className="flex-none">
        <Button
          className="w-full mt-6"
          size="2xl"
          isDisabled={artists.filter((artist) => artist.isSelected).length < 3}
          onPress={handleNext}
        >
          <ButtonText>Next</ButtonText>
        </Button>
      </View>
    </>
  );
};

export default Content5;
