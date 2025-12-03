export enum ViewState {
  HOME = 'HOME',
  RANDY = 'RANDY',
  YANKEES = 'YANKEES',
  STADIUMS = 'STADIUMS',
  LOGOS = 'LOGOS'
}

export interface TeamData {
  name: string;
  stadium: string;
  capacity: number;
  state: string;
  logoUrl?: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    }[];
  };
}