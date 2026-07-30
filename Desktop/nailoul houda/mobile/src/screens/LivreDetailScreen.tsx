import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getLivre } from '../api/endpoints';
import type { Chapitre, Livre } from '../api/types';
import type { LivresStackScreenProps } from '../navigation/types';

export default function LivreDetailScreen({ route }: LivresStackScreenProps<'LivreDetail'>) {
  const { id } = route.params;
  const [livre, setLivre] = useState<Livre | null>(null);
  const [chapitres, setChapitres] = useState<Chapitre[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    getLivre(id)
      .then(({ livre, chapitres }) => {
        setLivre(livre);
        setChapitres(chapitres);
      })
      .finally(() => setChargement(false));
  }, [id]);

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#0f766e" />
      </View>
    );
  }

  if (!livre) {
    return (
      <View style={styles.centre}>
        <Text>Livre introuvable.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contenu}>
      {livre.couvertureUrl ? (
        <Image source={{ uri: livre.couvertureUrl }} style={styles.couverture} />
      ) : null}

      <Text style={styles.titre}>{livre.titre}</Text>
      <Text style={styles.auteur}>{livre.auteur}</Text>
      {livre.description ? <Text style={styles.description}>{livre.description}</Text> : null}

      {livre.pdfOriginalUrl ? (
        <Pressable style={styles.boutonPdf} onPress={() => Linking.openURL(livre.pdfOriginalUrl!)}>
          <Text style={styles.boutonPdfTexte}>Ouvrir le PDF original</Text>
        </Pressable>
      ) : null}

      {chapitres.map((chapitre) => (
        <View key={chapitre._id} style={styles.chapitre}>
          <Text style={styles.chapitreTitre}>{chapitre.titre}</Text>
          <Text style={styles.texteArabe}>{chapitre.texteArabe}</Text>
          {chapitre.translitteration ? (
            <Text style={styles.translitteration}>{chapitre.translitteration}</Text>
          ) : null}
          {chapitre.traductionFr ? (
            <Text style={styles.traduction}>{chapitre.traductionFr}</Text>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  contenu: { padding: 16 },
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  couverture: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16, backgroundColor: '#eee' },
  titre: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  auteur: { fontSize: 14, color: '#64748b', marginTop: 2, marginBottom: 12 },
  description: { fontSize: 15, lineHeight: 22, color: '#1e293b', marginBottom: 16 },
  boutonPdf: {
    backgroundColor: '#0f766e',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  boutonPdfTexte: { color: '#fff', fontWeight: '600' },
  chapitre: {
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 16,
    marginTop: 16,
  },
  chapitreTitre: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  texteArabe: { fontSize: 18, textAlign: 'right', writingDirection: 'rtl', color: '#0f172a', marginBottom: 8 },
  translitteration: { fontSize: 14, fontStyle: 'italic', color: '#64748b', marginBottom: 8 },
  traduction: { fontSize: 15, lineHeight: 22, color: '#1e293b' },
});
