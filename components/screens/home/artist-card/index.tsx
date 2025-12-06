import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";

const ArtistCard = ({ artist }: any) => {
  return (
    <VStack className="items-center" space="md">
      <Image
        source={artist.imageUrl}
        alt="image"
        size="none"
        className="h-[96px] w-[96px] rounded-full"
      />
      <Text size="sm" className="text-typography-800 font-medium">
        {artist.name}
      </Text>
    </VStack>
  );
};

export default ArtistCard;
