import React, { useCallback, useMemo } from "react";
import { LayoutChangeEvent, Platform } from "react-native";
import { View } from "@/components/ui/view";

const ContentRenderer = React.memo(
  ({
    contentArray,
    currentContent,
    handleNext,
    setShowBottomSheet,
    selected,
    setSelected,
    inputName,
    setInputName,
    setContentHeight,
    windowHeight,
    insets,
  }: any) => {
    const ContentItem = contentArray[currentContent - 1];
    const isLastContent = currentContent === contentArray.length;

    // Calculate maxAllowedHeight using useMemo
    const maxAllowedHeight = useMemo(
      () => windowHeight - insets.top,
      [windowHeight, insets.top]
    );

    const onContentLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const { height } = event.nativeEvent.layout;
        const totalHeight =
          height + insets.bottom + 20 + (Platform.OS === "ios" ? 40 : 28);

        setContentHeight(
          totalHeight > maxAllowedHeight ? maxAllowedHeight : totalHeight
        );
      },
      [insets.bottom, maxAllowedHeight, setContentHeight]
    );

    return (
      <View onLayout={onContentLayout} className="w-full">
        <ContentItem
          {...(isLastContent
            ? { onClose: () => setShowBottomSheet(false) }
            : { handleNext })}
          selected={selected}
          setSelected={setSelected}
          inputName={inputName}
          setInputName={setInputName}
        />
      </View>
    );
  }
);

export default ContentRenderer;
