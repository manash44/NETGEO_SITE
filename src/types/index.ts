export interface HeroContent {
  title: string;
  description: string;
  buttonText: string;
}

export interface StoryContent {
  id: string;
  title: string;
  category: string;
  country?: string;
  description: string;
  buttonText: string;
  details?: string;
}

export interface PageContent {
  hero: HeroContent;
  stories: StoryContent[];
}
