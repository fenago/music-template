import React from "react";
import { VStack } from "@/components/ui/vstack";
import { ScrollView } from "@/components/ui/scroll-view";
import {
  AddIcon,
  ChevronDownIcon,
  Icon,
  SearchIcon,
} from "@/components/ui/icon";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import Tabs from "@/components/shared/top-tabs";
import { ListIcon } from "@/components/shared/icon";
import PlayList from "@/components/screens/library/play-list";
import { Fab, FabIcon, FabLabel } from "@/components/ui/fab";
import { TopTabsList, SongsList } from "@/data/screens/library";

export default function Library() {
  return (
    <VStack className="bg-background-0 flex-1 pt-safe">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-5"
      >
        <HStack space="sm" className="px-4 mt-3">
          <Text className="text-typography-950 font-medium grow" size="3xl">
            Library
          </Text>
          <Pressable className="p-1">
            <Icon as={SearchIcon} size="xl" className="text-background-800" />
          </Pressable>
        </HStack>

        <Tabs tabsList={TopTabsList} className="mt-6" />

        <HStack space="lg" className="px-4 my-4 justify-between">
          <Button className="px-3 gap-2" variant="link" action="secondary">
            <ButtonText>Recently played</ButtonText>
            <ButtonIcon as={ChevronDownIcon} />
          </Button>
          <Pressable className="p-1">
            <Icon
              as={ListIcon}
              className="fill-background-300 stroke-none h-7 w-7"
            />
          </Pressable>
        </HStack>

        <PlayList songsList={SongsList} />
      </ScrollView>
      <Fab size="lg" placement="bottom right">
        <FabLabel>New Playlist</FabLabel>
        <FabIcon as={AddIcon} />
      </Fab>
    </VStack>
  );
}
