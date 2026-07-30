import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getBio } from '../api/endpoints';
import type { Bio } from '../api/types';

export default function BioScreen() {
  const [bio, setBio] = useState<Bio | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    getBio()
      .then(setBio)
      .catch(() => setErreur(true))
      .finally(() => setChargement(false));
  }, []);

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#0f766e" />
      </View>
    );
  }

  if (erreur || !bio) {
    return (
      <View style={styles.centre}>
        <Text>Impossible de charger la biographie.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contenu}>
      {bio.photoPrincipaleUrl ? (
        <Image source={{ uri: bio.photoPrincipaleUrl }} style={styles.photo} />
      ) : null}

      <Text style={styles.titre}>Cheikh Said Kebe</Text>

      {(bio.dateNaissance || bio.dateDeces || bio.lieuNaissance) && (
        <Text style={styles.meta}>
          {[bio.dateNaissance, bio.dateDeces].filter(Boolean).join(' – ')}
          {bio.lieuNaissance ? ` · ${bio.lieuNaissance}` : ''}
        </Text>
      )}

      <Text style={styles.texte}>{bio.texteFr}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  contenu: { padding: 16 },
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  photo: { width: '100%', height: 240, borderRadius: 12, marginBottom: 16, backgroundColor: '#eee' },
  titre: { fontSize: 22, fontWeight: '700', marginBottom: 4, color: '#0f172a' },
  meta: { fontSize: 14, color: '#64748b', marginBottom: 16 },
  texte: { fontSize: 16, lineHeight: 24, color: '#1e293b' },
});
