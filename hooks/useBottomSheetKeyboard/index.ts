import { useCallback } from "react";

export const useBottomSheetKeyboard = () => {
  // The @gorhom/bottom-sheet library handles keyboard events internally
  // when using BottomSheetTextInput. These handlers can be used for
  // additional custom logic if needed.

  const handleOnFocus = useCallback(() => {
    // Custom focus logic can be added here if needed
  }, []);

  const handleOnBlur = useCallback(() => {
    // Custom blur logic can be added here if needed
  }, []);

  return {
    handleOnFocus,
    handleOnBlur,
  };
};
