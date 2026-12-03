import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";




export default function Index() {
  const [expandedId, setExpandedId] = useState<string | null>(null);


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
            Curiosidades e Relações{"\n"}Vivas
          </Text>
          <Text style={styles.heroDescription}>
            Compreenda as doenças, mecanismos de reprodução e relações ecológicas.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Doenças</Text>
          <Text style={styles.sectionSubtitle}>
            Patologias que costumam cair no enem.
          </Text>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Dengue e Febre Amarela: </strong>
              {"\n"}São arboviroses(doenças virais) transmitidas principalmente por mosquitos,
              com destaque para o Aedes Aegypti e, no caso da febre amarela silvestre, mosquitos Haemagogus e Sabethes

            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Doença de chagas: </strong>
              {"\n"}A doença de chagas é uma infecção causada pelo protozoário Trypranossoma cruzi, geralmente transmitida pelo contato 
              com as fezes de insetos conhecido como "barbeiros", por elementos contaminados ou da mãe para o filho durante a gestação.
            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Malária: </strong>
              {"\n"}É uma doença infecciosa, febril e potencialmente grave, causada por protozoário conhecidos como mosquitos-prego
              e transmitida principalmente pela picada da fêmea. No Brasil, os casos se concentram sobretudo na região amazônica.
            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Esquistossomosse ou Barriga d'água: </strong>
              {"\n"}É uma doença parasitária causada por vermes do gênero Schistossoma. No Brasil, principalmente pea Schistossoma mansoni.
              Ocorre pelo contato da pele com águas doces contaminadas por larvas liberadas por caramujos infectados.
            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Lombriga: </strong>
              {"\n"}É o nome popular do verme cilíndrico parasita Ascaris lumbricoides,causador da coença infecciosa ascarídíase no 
              intestino humano. Ocorre pela ingestão de ovos microscópicos presentes em água contaminada, solo, alimentos crus mal lavados ou mão sujas.
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Reprodução</Text>
          <Text style={styles.sectionSubtitle}>
            Estratégias reprodutivas e variabilidadede genética.
          </Text>
        </View>

        <View style={styles.infoCardWrapper2}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Bipartição: </strong>
              {"\n"}É uma reprodução assexuada, na qual a célula se divide em duas células-filhas, genéticamente idênticas, por simples 
              divisão celular mitótica.
            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper2}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Brotamento: </strong>
              {"\n"}É uma reprodução assexuada, na qual um broto surge na superfície do indivíduo genitor e pode se destacar ou 
              permanecer fixado formando colônias.
            </Text>
          </View>
        </View>

        <View style={styles.infoCardWrapper2}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              <strong>Reprodução Sexuada com Gametas: </strong>
              {"\n"}É uma reprodução sexuada, na qual ocorre a fusão de gametas haploides(n) masculinos e femininos gerando um zigoto
              diploide(2n), precedida por meiose e Crossing-over.
            </Text>
          </View>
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
  },
  infoCardWrapper: {
    marginTop: 18,
    marginHorizontal: 38,
    borderRadius: 28,
    backgroundColor: "#EAEAEA",
    shadowColor: "#e60000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 10,
    boxShadow: "0px 0px 14px rgb(255, 0, 0)",
  },
  infoCardWrapper2: {
    marginTop: 18,
    marginHorizontal: 38,
    borderRadius: 28,
    backgroundColor: "#EAEAEA",
    shadowColor: "#057aff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 10,
    boxShadow: "0px 0px 14px rgb(0, 47, 202)",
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
  cardsList: {
    marginTop: 26,
    paddingHorizontal: 28,
    gap: 20,
  },
  cardGlowWrapper: {
    borderRadius: 28,
    backgroundColor: "#F4F5F4",
    shadowColor: "#d60000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.65,
    shadowRadius: 12,
    elevation: 8,
    boxShadow: "0px 0px 14px rgba(76, 232, 56, 0.55)",
  },
  card: {
    backgroundColor: "#F4F5F4",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#23491E",
    paddingHorizontal: 22,
  },
  cardExpanded: {
    paddingTop: 22,
    paddingBottom: 24,
  },
  cardCollapsed: {
    paddingVertical: 20,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    paddingRight: 8,
  },
  bulletList: {
    marginTop: 14,
    gap: 6,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bulletDot: {
    color: "#1A1A1A",
    fontSize: 14,
    lineHeight: 20,
    width: 14,
  },
  bulletText: {
    color: "#1A1A1A",
    fontSize: 13.5,
    lineHeight: 20,
    flex: 1,
  },
});
