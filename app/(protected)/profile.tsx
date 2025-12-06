import React from "react";
import { VStack } from "@/components/ui/vstack";
import { ScrollView } from "@/components/ui/scroll-view";
import { Icon } from "@/components/ui/icon";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { PencilIcon } from "@/components/shared/icon";
import SongDetailCard from "@/components/shared/song-detail-card";
import SubHeading from "@/components/shared/sub-heading";
import { Avatar, AvatarFallbackText } from "@/components/ui/avatar";
import { Divider } from "@/components/ui/divider";
import { OptionsList, SongsList } from "@/data/screens/profile";

export default function Profile() {
  return (
    <VStack className="bg-background-0 flex-1 pt-safe">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5"
      >
        <HStack space="xs" className="mt-3">
          <Text className="text-typography-950 font-medium grow" size="3xl">
            Profile
          </Text>
          <Button action="secondary" variant="link" className="gap-1 px-4">
            <ButtonIcon
              as={PencilIcon}
              className="fill-background-500 stroke-none"
            />
            <ButtonText>Edit Profile</ButtonText>
          </Button>
        </HStack>

        <HStack space="lg" className="mt-5 mb-3 py-3 rounded-lg items-center">
          <Avatar className="bg-background-950" size="lg">
            <AvatarFallbackText className="text-typography-0">
              John Doe
            </AvatarFallbackText>
          </Avatar>
          <VStack className="gap-y-1.5">
            <Text size="xl" className="text-typography-800 font-medium">
              John Doe
            </Text>
            <Text className="text-typography-500">
              8 Followers | 32 Following
            </Text>
          </VStack>
        </HStack>

        <Divider className="" />

        <SubHeading heading="Your playlists" className="px-0" />
        <VStack space="md">
          {SongsList.map((song: any, index: number) => {
            return <SongDetailCard song={song} index={index} key={song.id} />;
          })}
        </VStack>

        <VStack className="my-6 px-1" space="md">
          {OptionsList.map((item: any) => {
            return (
              <Pressable
                className="flex-row items-center gap-x-3 h-10"
                key={item.id}
              >
                <Icon
                  size="lg"
                  as={item.icon}
                  className="text-background-500"
                />
                <Text size="lg" className="text-typography-500 font-medium">
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </VStack>
      </ScrollView>
    </VStack>
  );
}
