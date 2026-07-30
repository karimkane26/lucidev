import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getLivres } from '../api/endpoints';
import type { Livre } from '../api/types';
import type { LivresStackScreenProps } from '../navigation/types';

export default function LivresScreen({ navigation }: LivresStackScreenProps<'Livres'>) {
  const [livres, setLivres] = useState<Livre[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    getLivres()
      .then(setLivres)
      .finally(() => setChargement(false));
  }, []);

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#0f766e" />
      </View>
    );
  }

  return (
    <FlatList
      data={livres}
      keyExtractor={(item) => item._id}
      contentContainerStyle={styles.liste}
      ListEmptyComponent={
        <View style={styles.centre}>
          <Text>Aucun livre publié pour le moment.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.carte}
          onPress={() => navigation.navigate('LivreDetail', { id: item._id, titre: item.titre })}
        >
          {item.couvertureUrl ? (
            <Image source={{ uri: item.couvertureUrl }} style={styles.couverture} />
          ) : (
            <View style={[styles.couverture, styles.couverturePlaceholder]} />
          )}
          <View style={styles.infos}>
            <Text style={styles.titre}>{item.titre}</Text>
            <Text style={styles.auteur}>{item.auteur}</Text>
            {item.description ? (
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            ) : null}
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  liste: { padding: 16, gap: 12 },
  carte: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  couverture: { width: 80, height: 110, backgroundColor: '#e2e8f0' },
  couverturePlaceholder: {},
  infos: { flex: 1, padding: 12, justifyContent: 'center' },
  titre: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  auteur: { fontSize: 13, color: '#64748b', marginTop: 2 },
  description: { fontSize: 13, color: '#334155', marginTop: 6 },
});
