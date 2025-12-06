import { Dimensions } from "react-native";

export const useChildVisibility = ({
  scrollViewRef,
  childRefs,
  setChildRefs,
}: any) => {
  const checkChildVisibility = () => {
    if (childRefs.length !== 0) {
      let flag = false;
      const updatedChildRefs = childRefs.map((childRef: any) => {
        if (childRef.ref.current && scrollViewRef.current) {
          //@ts-ignore
          childRef.ref.current.measureLayout(
            scrollViewRef.current,
            (x: any, y: any, width: any, height: any) => {
              const windowHeight = Dimensions.get("window").height;
              //@ts-ignore
              const scrollY = scrollViewRef.current?._scrollY || 0;
              const isVisible =
                y >= scrollY && y <= scrollY + windowHeight - height;

              if (childRef.isVisible === false && isVisible) {
                childRef.isVisible = isVisible;
                flag = true;
              }
            },
            () => console.log("Measurement failed")
          );
        }
        return childRef;
      });
      if (flag) {
        setChildRefs(updatedChildRefs);
      }
    }
  };

  const handleScroll = (e: any) => {
    if (scrollViewRef.current) {
      scrollViewRef.current._scrollY = e.nativeEvent.contentOffset.y;
      checkChildVisibility();
    }
  };

  return { handleScroll };
};
