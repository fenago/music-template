import React from "react";
import { Grid, GridItem } from "@/components/ui/grid";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import Animated, { FadeInDown } from "react-native-reanimated";

const PlayList = ({ songsList }: any) => {
  const AnimatedGridItem = Animated.createAnimatedComponent(GridItem);
  return (
    <Grid
      className="gap-4 px-4"
      _extra={{
        className: "grid-cols-2",
      }}
    >
      {songsList.map((song: any, index: number) => {
        return (
          <AnimatedGridItem
            entering={FadeInDown.delay(index * 100)}
            key={song.id}
            className=""
            _extra={{
              className: "col-span-1",
            }}
          >
            <Image
              source={song.imageUrl}
              alt="image"
              className="w-full aspect-square rounded-lg"
              size="none"
            />
            <Text size="lg" className="text-typography-800 font-medium mt-2.5">
              {song.name}
            </Text>
            <Text className="text-typography-300">{song.description}</Text>
          </AnimatedGridItem>
        );
      })}
    </Grid>
  );
};

export default PlayList;
