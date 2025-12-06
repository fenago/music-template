import {
  SettingsIcon,
  DownloadIcon,
  AlertCircleIcon,
} from "@/components/ui/icon";
import { HistoryIcon } from "@/components/shared/icon";

export const OptionsList = [
  {
    id: 0,
    label: "Downloads",
    icon: DownloadIcon,
  },
  {
    id: 1,
    label: "History",
    icon: HistoryIcon,
  },
  {
    id: 2,
    label: "Settings",
    icon: SettingsIcon,
  },
  {
    id: 4,
    label: "Help & feedback",
    icon: AlertCircleIcon,
  },
];

export const SongsList = [
  {
    id: 1,
    name: "Any Day",
    description: "Riz Ahmed, Jay Sean",
    imageUrl: require("@/assets/images/home/song1.png"),
  },
  {
    id: 2,
    name: "Deep Revetence (feet. Nipsey Hussle)",
    description: "Bid Sean,  Nipsey Hussle",
    imageUrl: require("@/assets/images/home/song2.png"),
  },
  {
    id: 3,
    name: "Sundress",
    description: "A$AP Rocky",
    imageUrl: require("@/assets/images/home/song3.png"),
  },
];
