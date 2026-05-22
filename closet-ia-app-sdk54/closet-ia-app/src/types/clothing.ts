export type ClothingItem = {
  id: number;
  nombre: string;
  tipo: string;
  color: string;
  temporada: string;
  ocasion: string;
  nivelAbrigo: string;
  imagenUri: string;
  notas: string;
  fechaCreacion: string;
};

export type NewClothingItem = Omit<ClothingItem, 'id' | 'fechaCreacion'>;

export type OutfitIdeaRequest = {
  prendas: ClothingItem[];
  contexto?: string;
};
