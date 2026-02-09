import { ImageType } from "./types";

export const filterTags = [
      "animals", "plants", "nature",
      "city", "building",
      "technology", "love", "friendship",
      "family", "happy", "sad", "emotional"
]

export const sampleImages: ImageType[] = [
  {
    id: 1,
    title: "Midnight Server Room",
    description: "Late-night snapshot of my homelab rack glowing like a small city.",
    tags: ["tech", "servers", "homelab", "night"],
    created_at: new Date("2025-01-14T22:18:00Z")
  },
  {
    id: 2,
    title: "First API Success",
    description: "Terminal screenshot the moment everything finally worked.",
    tags: ["coding", "backend", "victory", "debugging"],
    created_at: new Date("2025-02-02T16:05:33Z")
  },
  {
    id: 3,
    title: "Garnet Ore Find",
    description: "",
    tags: ["minecraft", "garnet", "mining", "modding"],
    created_at: new Date("2025-02-07T09:42:10Z")
  }
];
