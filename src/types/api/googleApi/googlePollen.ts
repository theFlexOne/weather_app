export type GooglePollenAPIData = {
  regionCode: string;
  dailyInfo: DailyInfo[];
};

type DailyInfo = {
  date: Date;
  pollenTypeInfo: PollenTypeInfo[];
  plantInfo: PlantInfo[];
};

type PlantInfo = {
  code: string;
  displayName: string;
  inSeason?: boolean;
  indexInfo?: IndexInfo;
  plantDescription?: PlantDescription;
};

type PlantDescription = {
  type: string;
  family: string;
  season: string;
  specialColors: string;
  specialShapes: string;
  crossReaction: string;
  picture: string;
  pictureCloseup: string;
};

export type PollenTypeInfo = {
  code: string;
  displayName: string;
  inSeason: boolean;
  indexInfo: IndexInfo;
  healthRecommendations: string[];
};

type IndexInfo = {
  code: string;
  displayName: string;
  value: number;
  category: string;
  indexDescription: string;
  color: Color;
};

type Color = {
  green: number;
  blue: number;
  red?: number;
};

type Date = {
  year: number;
  month: number;
  day: number;
};
