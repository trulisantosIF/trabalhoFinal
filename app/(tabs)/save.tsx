import { TopicCard, TopicItem } from "@/components/card";
import { db } from "@/FirebaseConfig";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ENEM_TOPICS: TopicItem[] = [
  {
    id: "ecologia",
    title: "Ecologia",
    bullets: [
      "Cadeias e teias alimentares",
      "Relações ecológicas (intraespecíficas e interespecíficas, como o mutualismo)",
      "Ciclos biogeoquímicos (água, carbono, nitrogênio)",
      "Biomas brasileiros e sucessão ecológica",
    ],
  },
  {
    id: "fisiologia",
    title: "Fisiologia Humana e Animal",
    bullets: [
      "Sistema digestório, enzimático e absorção de nutrientes",
      "Sistemas cardiovascular e respiratório (hematose e transporte de gases)",
      "Sistema imunológico, vacinas e soros",
    ],
  },
  {
    id: "botanica",
    title: "Botânica",
    bullets: [
      "Grupos vegetais: Briófitas, Pteridófitas, Gimnospermas e Angiospermas",
      "Fisiologia vegetal: fotossíntese, transpiração e condução de seiva",
    ],
  },
];

export default function SaveScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [userNotes, setUserNotes] = useState<TopicItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [titleInput, setTitleInput] = useState("");
  const [contentInput, setContentInput] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);


  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "estudos"),
      (snapshot) => {
        const items: TopicItem[] = snapshot.docs.map((document) => {
          const data = document.data();
          return {
            id: document.id,
            title: data.title || "Sem título",
            bullets: Array.isArray(data.bullets) ? data.bullets : [],
          };
        });
        setUserNotes(items);
      },
      (error) => {
        console.log("Erro ao ler Firestore:", error);
      }
    );

    return unsubscribe;
  }, []);

  const handleSaveCard = async () => {
    if (!titleInput.trim() || !contentInput.trim()) {
      return;
    }

    const bulletsArray = contentInput
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    try {
      if (editingId) {
        // UPDATE
        await updateDoc(doc(db, "estudos", editingId), {
          title: titleInput.trim(),
          bullets: bulletsArray,
        });
        setEditingId(null);
      } else {
        // CREATE
        await addDoc(collection(db, "estudos"), {
          title: titleInput.trim(),
          bullets: bulletsArray,
          createdAt: Date.now(),
        });
      }

      setTitleInput("");
      setContentInput("");
    } catch (error: any) {
      console.log("Erro ao salvar no Firebase:", error.message);
    }
  };


  const handleStartEdit = (item: TopicItem) => {
    setEditingId(item.id);
    setTitleInput(item.title);
    setContentInput(item.bullets.join("\n"));
  };

  // DELETA
  const handleDeleteCard = async (id: string) => {
    try {
      await deleteDoc(doc(db, "estudos", id));

      if (editingId === id) {
        setEditingId(null);
        setTitleInput("");
        setContentInput("");
      }
    } catch (error: any) {
      console.log("Erro ao excluir:", error);
    }
  };

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };


  const filteredNotes = userNotes.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.bullets.some((b) =>
        b.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#24421F" barStyle="light-content" />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
  
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Meus Cards de Estudo</Text>
          <Text style={styles.sectionSubtitle}>
            Crie seus próprios resumos e salve na nuvem
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            {editingId ? "Editando Card" : "Criar Novo Card"}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Título (ex: Genética - 1ª Lei de Mendel)"
            placeholderTextColor="#777"
            value={titleInput}
            onChangeText={setTitleInput}
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Conteúdo (aperte Enter para criar cada tópico)"
            placeholderTextColor="#777"
            value={contentInput}
            onChangeText={setContentInput}
            multiline
          />

          <View style={styles.formButtons}>
            {editingId && (
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  setEditingId(null);
                  setTitleInput("");
                  setContentInput("");
                }}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveCard}>
              <Text style={styles.saveBtnText}>
                {editingId ? "Atualizar Card" : "Salvar Card"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>


        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#555" />
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar nos meus cards..."
            placeholderTextColor="#777"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#777" />
            </TouchableOpacity>
          )}
        </View>


        <View style={styles.cardsList}>
          {filteredNotes.length === 0 ? (
            <Text style={styles.emptyText}>
              {searchQuery
                ? "Nenhum card encontrado na pesquisa."
                : "Você ainda não criou nenhum card. Use o formulário acima!"}
            </Text>
          ) : (
            filteredNotes.map((topic) => (
              <TopicCard
                key={topic.id}
                title={topic.title}
                bullets={topic.bullets}
                isExpanded={expandedId === topic.id}
                onPress={() => toggleCard(topic.id)}
                onEdit={() => handleStartEdit(topic)}
                onDelete={() => handleDeleteCard(topic.id)}
              />
            ))
          )}
        </View>


        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Conteúdos ENEM</Text>
          <Text style={styles.sectionSubtitle}>
            Tópicos com maior incidência histórica no exame
          </Text>
        </View>

        <View style={styles.cardsList}>
          {ENEM_TOPICS.map((topic) => (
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
    paddingTop: 16,
    paddingBottom: 36,
  },
  sectionHeader: {
    marginTop: 22,
    marginHorizontal: 22,
  },
  sectionTitle: {
    color: "#000000",
    fontSize: 23,
    fontWeight: "700",
  },
  sectionSubtitle: {
    color: "#6E6E6E",
    fontSize: 14.5,
    marginTop: 4,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 22,
    marginTop: 14,
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#23491E",
    gap: 10,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#134E09",
  },
  input: {
    backgroundColor: "#F4F5F4",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14.5,
    color: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#CCCCCC",
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  formButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: "#134E09",
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  cancelBtn: {
    backgroundColor: "#E0E0E0",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    alignItems: "center",
  },
  cancelBtnText: {
    color: "#333333",
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 22,
    marginTop: 16,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "#23491E",
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#1A1A1A",
  },
  cardsList: {
    marginTop: 18,
    paddingHorizontal: 24,
    gap: 18,
  },
  emptyText: {
    textAlign: "center",
    color: "#6E6E6E",
    fontSize: 14,
    marginVertical: 8,
  },
});