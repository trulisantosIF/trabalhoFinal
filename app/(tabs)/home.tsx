import { TopicCard, TopicItem } from "@/components/card";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";

const TOPICS: TopicItem[] = [
    {
    id: "porifera",
    title: "Poríferos",
    bullets: [
      "Poríferos (Porifera)",
      "Exemplo: Esponjas marinhas e de água doce.",
      "Características: Animais simples, sésseis (fixos ao substrato), sem tecidos verdadeiros ou órgãos definidos, com corpo cheio de poros e digestão intracelular.",
    ],
  },
  {
    id: "cnidaria",
    title: "Cnidários",
    bullets: [
      "Cnidários (Cnidaria)",
      "Exemplo: Águas-vivas (medusas), anêmonas-do-mar e corais.",
      "Características: Diploblásticos, possuem simetria radial e células urticantes chamadas cnidócitos.",
    ],
  },
  {
    id: "platyhelmintes",
    title: "Platelmintos",
    bullets: [
      "Platelmintos (Platyhelminthes)",
      "Exemplo: Planárias, tênias e esquistossomos.",
      "Características: Vermes de corpo achatado, triblásticos e acelomados, com simetria bilateral e sistema digestório incompleto.",
    ],
  },
  {
    id: "nematoda",
    title: "Nematelmintos",
    bullets: [
      "Nematelmintos ou Nematódeos (Nematoda)",
      "Exemplo: Lombrigas (Ascaris lumbricoides) e oxiúros.",
      "Características: Vermes de corpo cilíndrico, triblásticos e pseudocelomados, com sistema digestório completo.",
    ],
  },
  {
    id: "annelida",
    title: "Anelídeos",
    bullets: [
      "Anelídeos (Annelida)",
      "Exemplo: Minhocas e sanguessugas.",
      "Características: Corpo cilíndrico e segmentado (metameria), triblásticos celomados e com sistema circulatório fechado.",
    ],
  },
  {
    id: "mollusca",
    title: "Moluscos",
    bullets: [
      "Moluscos (Mollusca)",
      "Exemplo: Polvos, lulas, ostras, caracóis e mariscos.",
      "Características: Corpo mole (muitos protegidos por concha calcária), com presença de um pé muscular e um manto.",
    ],
  },
  {
    id: "arthropoda",
    title: "Artrópodes",
    bullets: [
      "Artrópodes (Arthropoda)",
      "Exemplo: Insetos (formigas, besouros), aracnídeos (aranhas), crustáceos (caranguejos) e miriápodes.",
      "Características: É o maior filo do reino animal; possuem exoesqueleto de quitina, corpo segmentado e apêndices articulados (patas e antenas).",
    ],
  },
  {
    id: "echinodermata",
    title: "Equinodermos",
    bullets: [
      "Equinodermos (Echinodermata)",
      "Exemplo: Estrelas-do-mar, ouriços-do-mar e pepinos-do-mar.",
      "Características: Exclusivamente marinhos, possuem endoesqueleto calcário, sistema aquífero (ambulacrário) e simetria radial na fase adulta.",
    ],
  },
  {
    id: "chordata",
    title: "Cordados",
    bullets: [
      "Cordados (Chordata)",
      "Exemplo: Peixes, anfíbios, répteis, aves e mamíferos (incluindo os seres humanos).",
      "Características: Presença de notocorda, tubo nervoso dorsal, fendas faringianas e cauda pós-anal em alguma fase da vida.",
    ],
  },
];

export default function Index() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#24421F" barStyle="light-content" />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Explorando a vida{"\n"}selvagem
          </Text>
          <Text style={styles.heroDescription}>
            Consulte os tópicos essenciais de Zoologia, Famílias e as
            Classificações biológicas.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Zoologia</Text>
          <Text style={styles.sectionSubtitle}>
            Estudo do Reino Animal e biodiversidade
          </Text>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              A zoologia é a área da biologia que estuda a vida dos animais,
              compreendendo suas espécies e características tais como a
              estrutura, a fisiologia, evolução e o comportamento desses{" "}
              <Text style={styles.underlinedText}>seres vivos</Text> em seu{" "}
              <Text style={styles.underlinedText}>habitat natural</Text>. De um
              modo geral, pode-se dizer que os animais são classificados em
              seres pluricelulares (possuem várias células), eucariontes (possui
              a carioteca), heterótrofos (não produz o próprio alimento), e
              aeróbicos (necessitam de oxigênio para sobreviver).
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>O Reino Animal</Text>
          <Text style={styles.sectionSubtitle}>
            Os principais filos da biologia.
          </Text>
        </View>

        <View style={styles.cardsList}>
          {TOPICS.map((topic) => (
            <TopicCard
              key={topic.id}
              title={topic.title}
              bullets={topic.bullets}
              isExpanded={expandedId === topic.id}
              onPress={() => toggleCard(topic.id)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#24421F",
  },
  content: {
    flex: 1,
    backgroundColor: "#F4F5F4",
  },
  contentContainer: {
    paddingTop: 24,
    paddingBottom: 36,
  },
  cardsList: {
    marginTop: 26,
    paddingHorizontal: 28,
    gap: 20,
  },
  heroCard: {
    backgroundColor: "#134E09",
    marginHorizontal: 28,
    borderRadius: 24,
    paddingVertical: 22,
    paddingHorizontal: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    lineHeight: 26,
  },
  heroDescription: {
    color: "#8CE84B",
    fontSize: 16,
    lineHeight: 22,
    marginTop: 14,
    fontWeight: "400",
  },
  sectionHeader: {
    marginTop: 26,
    marginHorizontal: 18,
  },
  sectionTitle: {
    color: "#000000",
    fontSize: 24,
    fontWeight: "600",
  },
  sectionSubtitle: {
    color: "#6E6E6E",
    fontSize: 15.5,
    marginTop: 4,
  },infoCardWrapper: {
    marginTop: 18,
    marginHorizontal: 38,
    borderRadius: 28,
    backgroundColor: "#EAEAEA",
    shadowColor: "#4CE838",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 10,
    boxShadow: "0px 0px 14px rgba(76, 232, 56, 0.55)",
  },
  infoCard: {
    backgroundColor: "#EAEAEA",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#2E2E2E",
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  infoText: {
    color: "#1A1A1A",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  underlinedText: {
    textDecorationLine: "underline",
  },
});