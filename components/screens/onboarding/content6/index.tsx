import React, { useState } from "react";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { CheckIcon, Icon, SearchIcon } from "@/components/ui/icon";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Grid, GridItem } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";
import { PodcastsList } from "@/data/screens/onboarding";
import { BottomSheetScrollView } from "@/components/shared/bottom-sheet";

interface IContent {
  handleNext?: () => void;
  onClose?: () => void;
  selected?: any;
  setSelected?: any;
}

const Content6 = ({ handleNext, setSelected }: IContent) => {
  const [podcasts, setPodcasts] = useState(
    PodcastsList.map((podcast) => ({ ...podcast, isSelected: false }))
  );

  const handleSelectPodcast = (id: number) => {
    setPodcasts(
      podcasts.map((podcast) =>
        podcast.id === id
          ? { ...podcast, isSelected: !podcast.isSelected }
          : podcast
      )
    );
  };

  const updateSelectedPodcasts = (podcast: (typeof podcasts)[0]) => {
    setSelected((prev: any) => {
      const exists = prev.find((item: any) => item.id === podcast.id);
      if (exists) {
        return prev.filter((item: any) => item.id !== podcast.id);
      } else {
        return [...prev, podcast];
      }
    });
  };

  return (
    <>
      <HStack className="h-1" space="md">
        <Box className="bg-outline-700 w-8 rounded-full" />
        <Box className="bg-outline-700 w-8 rounded-full" />
        <Box className="bg-outline-200 w-8 rounded-full" />
      </HStack>

      <HStack className="justify-between items-center w-full mt-6">
        <Text className="font-semibold text-typography-900" size="2xl">
          Pick 3 podcast you like
        </Text>
        <Button className="px-4 py-2" action="secondary" variant="link">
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
          {podcasts.map((podcast, index) => (
            <GridItem
              key={index}
              className="items-center"
              _extra={{
                className: "col-span-1",
              }}
            >
              <Pressable
                onPress={() => {
                  handleSelectPodcast(podcast.id);
                  updateSelectedPodcasts(podcast);
                }}
                className="items-center justify-center gap-2.5 w-full flex-1 px-1 py-2"
              >
                <Image
                  source={podcast.imgUrl}
                  alt={"image"}
                  size="none"
                  className={`
                  w-full aspect-square rounded-lg
                  ${
                    podcast.isSelected
                      ? "border-2 border-[#282FB1] p-0"
                      : "p-0.5"
                  }
                `}
                />
                {podcast.isSelected && (
                  <Box className="absolute top-4 right-3 bg-primary-500 rounded-full p-1 h-6 w-6">
                    <Icon as={CheckIcon} size='sm' />
                  </Box>
                )}

                <Text className="text-typography-800 font-medium">
                  {podcast.name}
                </Text>
              </Pressable>
            </GridItem>
          ))}
        </Grid>
      </BottomSheetScrollView>

      <Button
        className="w-full mt-6"
        size="2xl"
        isDisabled={podcasts.filter((podcast) => podcast.isSelected).length < 3}
        onPress={handleNext}
      >
        <ButtonText>Next</ButtonText>
      </Button>
    </>
  );
};

export default Content6;
