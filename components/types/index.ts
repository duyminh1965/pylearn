import { Dispatch, SetStateAction } from "react";

import { Id } from "@/convex/_generated/dataModel";

export interface EmptyStateProps {
  title: string;
  search?: boolean;
  buttonText?: string;
  buttonLink?: string;
}

export interface TopPodlumesProps {
  _id: Id<"users">;
  _creationTime: number;
  email: string;
  imageUrl: string;
  clerkId: string;
  name: string;
  podlume: {
    podlumeTitle: string;
    podlumeId: Id<"podlume">;
  }[];
  totalPodlumes: number;
}

export interface PodlumeProps {
  _id: Id<"podlume">;
  _creationTime: number;
  audioStorageId: Id<"_storage"> | null;
  user: Id<"users">;
  podlumeTitle: string;
  podlumeDescription: string;
  audioUrl: string | null;
  imageUrl: string | null;
  imageStorageId: Id<"_storage"> | null;
  author: string;
  authorId: string;
  authorImageUrl: string;
  voicePrompt: string;
  imagePrompt: string | null;
  voiceType: string;
  audioDuration: number;
  views: number;
}

export interface ProfilePodlumeProps {
  podlume: PodlumeProps[];
  listeners: number;
}

export interface GeneratePodlumeProps {
  voiceType: string;
  setAudio: Dispatch<SetStateAction<string>>;
  audio: string;
  setAudioStorageId: Dispatch<SetStateAction<Id<"_storage"> | null>>;
  voicePrompt: string;
  setVoicePrompt: Dispatch<SetStateAction<string>>;
  setAudioDuration: Dispatch<SetStateAction<number>>;
}

export interface GenerateThumbnailProps {
  setImage: Dispatch<SetStateAction<string>>;
  setImageStorageId: Dispatch<SetStateAction<Id<"_storage"> | null>>;
  image: string;
  imagePrompt: string;
  setImagePrompt: Dispatch<SetStateAction<string>>;
}

export interface LatestPodlumeCardProps {
  imgUrl: string;
  title: string;
  duration: string;
  index: number;
  audioUrl: string;
  author: string;
  views: number;
  podlumeId: Id<"podlume">;
}

export interface PodlumeDetailPlayerProps {
  audioUrl: string;
  podlumeTitle: string;
  author: string;
  isOwner: boolean;
  imageUrl: string;
  podlumeId: Id<"podlume">;
  imageStorageId: Id<"_storage">;
  audioStorageId: Id<"_storage">;
  authorImageUrl: string;
  authorId: string;
}

export interface AudioProps {
  title: string;
  audioUrl: string;
  author: string;
  imageUrl: string;
  podlumeId: Id<'podlume'>;
}
export interface AudioContextType {
  audio: AudioProps | undefined;
  setAudio: React.Dispatch<React.SetStateAction<AudioProps | undefined>>;
}

export interface PodlumeCardProps {
  imgUrl: string;
  title: string;
  description: string;
  podlumeId: Id<'podlume'>;
}

export interface CarouselProps {
  fansLikeDetail: TopPodlumesProps[];
}

export interface ProfileCardProps {
  podlumeData: ProfilePodlumeProps;
  imageUrl: string;
  userFirstName: string;
}

export type UseDotButtonType = {
  selectedIndex: number;
  scrollSnaps: number[];
  onDotButtonClick: (index: number) => void;
};

// 1. Unified Configuration for all levels
export const COURSE_CONFIG = {
  beginner: {
    title: "Learn Python: Beginner",
    tagline: "Your coding journey starts here",
    description: "Master the fundamentals with bite-sized lessons, interactive quizzes, and hands-on projects.",
    levelLabel: "Beginner friendly",
    apiRoute: "/api/progress/beginner",
    defaultCode: 'name = "Python learner"\nprint("Welcome, " + name)\n\nfor i in range(1, 4):\n    print("Practice", i)',
    textColor: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    _Color: 'emerald'
  },
  intermediate: {
    title: "Learn Python: Intermediate",
    tagline: "Bridge the gap between basics and mastery",
    description: "Level up with decorators, generators, type hinting, OOP patterns, and real-world data handling.",
    levelLabel: "Intermediate level",
    apiRoute: "/api/progress/intermediate",
    defaultCode: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("Pythonista"))',
    textColor: 'text-blue-500',
    bgColor: 'bg-blue-100',
    _Color: 'blue'
  },
  advanced: {
    title: "Learn Python: Advanced",
    tagline: "Master Python's internals & performance",
    description: "Deep dive into asyncio, metaclasses, C-extensions, performance profiling, and advanced design patterns.",
    levelLabel: "Advanced level",
    apiRoute: "/api/progress/advanced",
    defaultCode: 'import asyncio\n\nasync def main():\n    print("Welcome to Advanced Python!")\n    await asyncio.sleep(1)\n    print("Mastering concurrency...")\n\nasyncio.run(main())',
    textColor: 'text-violet-500',
    bgColor: 'bg-violet-100',
    _Color: 'violet'
  }
} as const;
