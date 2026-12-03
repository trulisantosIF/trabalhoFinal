import { ImageBackground } from 'expo-image';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { auth } from '../FirebaseConfig';

const Index = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = async () => {
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      if (user) router.replace('/(tabs)/home');
    } catch (error: any) {
      console.log(error);
      alert('Falha ao logar: ' + error.message);
    }
  };

  const signUp = async () => {
    try {
      const user = await createUserWithEmailAndPassword(auth, email, password);
      if (user) router.replace('/(tabs)/home');
    } catch (error: any) {
      console.log(error);
      alert('Falha ao criar conta: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      

      <View style={styles.cardWrapper}>
      

        <View style={styles.card}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.textInput}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha:</Text>
          <TextInput
            style={styles.textInput}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.button} onPress={signIn} activeOpacity={0.8}>
              <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={signUp} activeOpacity={0.8}>
              <Text style={styles.buttonText}>Criar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {
        <ImageBackground source={require("../assets/images/fundo.png")} style={styles.backgroundLeaves} />
      }

    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C5926',
    alignItems: 'center',
    justifyContent: 'flex-start',
    zIndex:1 
  },

  backgroundLeaves:{
    width:'100%',
    height:'100%',
    position: 'absolute',
    top: 0,
    objectFit: "cover",
    resizeMode:"cover",
    zIndex:-1

  },
  cardWrapper: {
    width: '84%',
    maxWidth: 340,
    marginTop: 125, 
    position: 'relative',

  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 28,
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    fontSize: 18,
    color: '#1E1E1E',
    marginBottom: 8,
    marginLeft: 4,
    fontWeight: '400',
  },
  textInput: {
    backgroundColor: '#737373', 
    borderRadius: 21,
    height: 42,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 18,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 18,
    marginTop: 10,
  },
  button: {
    flex: 1,
    backgroundColor: '#C4E8A7', 
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 4,
    elevation: 4,
  },
   buttonText: {
    color: '#1E1E1E',
    fontSize: 16,
    fontWeight: '500',
  },
});

