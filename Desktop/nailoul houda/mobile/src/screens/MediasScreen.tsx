import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getMedias } from '../api/endpoints';
import type { Media } from '../api/types';

type Onglet = 'photo' | 'video';

export default function MediasScreen() {
  const [onglet, setOnglet] = useState<Onglet>('photo');
  const [medias, setMedias] = useState<Media[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    setChargement(true);
    getMedias(onglet)
      .then(setMedias)
      .finally(() => setChargement(false));
  }, [onglet]);

  return (
    <View style={styles.container}>
      <View style={styles.onglets}>
        <Pressable
          style={[styles.onglet, onglet === 'photo' && styles.ongletActif]}
          onPress={() => setOnglet('photo')}
        >
          <Text style={[styles.ongletTexte, onglet === 'photo' && styles.ongletTexteActif]}>
            Photos
          </Text>
        </Pressable>
        <Pressable
          style={[styles.onglet, onglet === 'video' && styles.ongletActif]}
          onPress={() => setOnglet('video')}
        >
          <Text style={[styles.ongletTexte, onglet === 'video' && styles.ongletTexteActif]}>
            Vidéos
          </Text>
        </Pressable>
      </View>

      {chargement ? (
        <View style={styles.centre}>
          <ActivityIndicator size="large" color="#0f766e" />
        </View>
      ) : onglet === 'photo' ? (
        <FlatList
          key="photos"
          data={medias}
          keyExtractor={(item) => item._id}
          numColumns={2}
          contentContainerStyle={styles.grille}
          columnWrapperStyle={styles.colonne}
          ListEmptyComponent={
            <View style={styles.centre}>
              <Text>Aucune photo pour le moment.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.vignette}>
              <Image source={{ uri: item.url }} style={styles.vignetteImage} />
              {item.legende ? <Text style={styles.legende}>{item.legende}</Text> : null}
            </View>
          )}
        />
      ) : (
        <FlatList
          key="videos"
          data={medias}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={
            <View style={styles.centre}>
              <Text>Aucune vidéo pour le moment.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable style={styles.ligneVideo} onPress={() => Linking.openURL(item.url)}>
              <Text style={styles.videoTitre}>{item.legende || 'Vidéo'}</Text>
              <Text style={styles.videoLien} numberOfLines={1}>
                {item.url}
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  onglets: { flexDirection: 'row', padding: 12, gap: 8 },
  onglet: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
  },
  ongletActif: { backgroundColor: '#0f766e' },
  ongletTexte: { fontWeight: '600', color: '#334155' },
  ongletTexteActif: { color: '#fff' },
  grille: { padding: 12 },
  colonne: { gap: 12 },
  vignette: { flex: 1, marginBottom: 12 },
  vignetteImage: { width: '100%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#e2e8f0' },
  legende: { fontSize: 12, color: '#64748b', marginTop: 4 },
  liste: { padding: 16, gap: 12 },
  ligneVideo: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  videoTitre: { fontSize: 15, fontWeight: '600', color: '#0f172a' },
  videoLien: { fontSize: 12, color: '#0f766e', marginTop: 4 },
});
