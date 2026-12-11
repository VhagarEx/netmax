export type Title = {
  id: number;
  name: string;
  year: number;
  genre: string;
  posterPath: string | null;
};

export const titles: readonly Title[] = [];
