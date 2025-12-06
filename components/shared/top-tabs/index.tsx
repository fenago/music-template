import React, { useState } from "react";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { ScrollView } from "@/components/ui/scroll-view";

const Tabs = ({ tabsList, className }: any) => {
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName={`gap-2.5 px-4 ${className}`}
    >
      {tabsList.map((tab: any) => {
        return (
          <Pressable
            key={tab.id}
            className={`${
              activeTabIndex === tab.id ? "bg-[#2126A2]" : "bg-background-50"
            } rounded-full px-5 py-2`}
            onPress={() => setActiveTabIndex(tab.id)}
          >
            <Text size="lg" className="text-typography-950">
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default Tabs;
