import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type LivresStackParamList = {
  Livres: undefined;
  LivreDetail: { id: string; titre: string };
};

export type RootTabParamList = {
  Bio: undefined;
  LivresStack: undefined;
  Medias: undefined;
};

export type LivresStackScreenProps<T extends keyof LivresStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<LivresStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;
