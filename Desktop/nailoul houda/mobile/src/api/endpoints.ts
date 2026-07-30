import { api } from './client';
import type { Bio, Chapitre, Livre, Media } from './types';

export const getBio = async (): Promise<Bio> => {
  const { data } = await api.get<{ success: boolean; bio: Bio }>('/bio');
  return data.bio;
};

export const getLivres = async (): Promise<Livre[]> => {
  const { data } = await api.get<{ success: boolean; livres: Livre[] }>('/livres');
  return data.livres;
};

export const getLivre = async (
  id: string
): Promise<{ livre: Livre; chapitres: Chapitre[] }> => {
  const { data } = await api.get<{ success: boolean; livre: Livre; chapitres: Chapitre[] }>(
    `/livres/${id}`
  );
  return { livre: data.livre, chapitres: data.chapitres };
};

export const getMedias = async (type?: 'photo' | 'video'): Promise<Media[]> => {
  const { data } = await api.get<{ success: boolean; medias: Media[] }>('/medias', {
    params: type ? { type } : undefined,
  });
  return data.medias;
};
