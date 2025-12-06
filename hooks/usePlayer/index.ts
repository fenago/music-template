import { Audio, AVPlaybackStatus } from "expo-av";
import { useRef, useState } from "react";
import { Asset } from "expo-asset";

export function usePlayer() {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis);

      if (status.didJustFinish) {
        setIsPlaying(false);
      }
    }
  };

  const loadMusic = async (song: any) => {
    try {
      // Validate audio URL
      if (!song || !song.audioUrl) {
        console.error("Invalid song or audio URL");
        return;
      }

      console.log("Starting to load audio...");

      // Unload any existing sound first
      if (soundRef.current) {
        try {
          const status = await soundRef.current.getStatusAsync();
          if (status.isLoaded) {
            await soundRef.current.stopAsync();
            await soundRef.current.unloadAsync();
          }
        } catch (e) {
          console.log("Error unloading previous sound:", e);
        }
        soundRef.current = null;
      }

      // Reset state before loading
      setIsPlaying(false);
      setPosition(0);
      setDuration(0);

      // Set up audio mode before loading
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        shouldDuckAndroid: true,
      });

      // Try to load the asset first to ensure it's available
      let audioSource = song.audioUrl;

      // If it's a require() module number, convert it to an asset
      if (typeof song.audioUrl === "number") {
        console.log("Loading asset for module:", song.audioUrl);
        const asset = Asset.fromModule(song.audioUrl);
        await asset.downloadAsync();
        audioSource = { uri: asset.localUri || asset.uri };
        console.log("Asset loaded:", audioSource);
      }

      console.log("Creating audio sound with source:", audioSource);

      // Load the new sound with error handling
      const { sound, status } = await Audio.Sound.createAsync(
        audioSource,
        {
          shouldPlay: false,
          progressUpdateIntervalMillis: 100,
        },
        onPlaybackStatusUpdate
      );

      console.log("Audio loaded, status:", status);

      if (!status.isLoaded) {
        throw new Error("Audio failed to load - status not loaded");
      }

      soundRef.current = sound;

      // Small delay before playing to ensure everything is ready
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Play after successful load
      await sound.playAsync();
      setIsPlaying(true);

      console.log("Audio playing successfully");
    } catch (error: any) {
      console.error("Error loading music:", error);
      console.error("Error details:", JSON.stringify(error, null, 2));
      setIsPlaying(false);
      setPosition(0);
      setDuration(0);
      soundRef.current = null;

      // Show user-friendly error
      alert(
        `Failed to load audio: ${
          error.message || "Unknown error"
        }. The audio file may be corrupted or in an unsupported format.`
      );
    }
  };

  const toggleMusic = async () => {
    try {
      if (isPlaying) {
        await soundRef.current?.pauseAsync();
        setIsPlaying(false);
      } else {
        await soundRef.current?.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error toggling music:", error);
    }
  };

  const stopMusic = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
        setIsPlaying(false);
        setPosition(0);
        setDuration(0);
      } catch (error) {
        console.error("Error stopping sound:", error);
      }
    }
  };

  return {
    isPlaying,
    position,
    duration,
    loadMusic,
    toggleMusic,
    stopMusic,
  };
}
