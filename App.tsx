import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const metaDiaria = 2000;
  const atingiuMeta = agua >= metaDiaria;

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }
  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }
  function resetarAgua(): void {
    setAgua(0);
  }
  return (
    <View
      style={[
        styles.container,
        darkMode ? styles.darkContainer : styles.lightContainer,
      ]}
    >
      <Text
        style={[
          styles.titulo,
          darkMode ? styles.darkText : styles.lightText,
        ]}
      >
        Controle de Água
      </Text>

      <Text
        style={[
          styles.valor,
          atingiuMeta ? styles.metaAtingida : darkMode ? styles.darkText : styles.lightText,
        ]}
      >
        {agua} ml
      </Text>

      <Text
        style={
          darkMode ? styles.darkText : styles.lightText
        }
      >
        Meta diária: {metaDiaria} ml
      </Text>

      {atingiuMeta && (
        <Text style={styles.metaTexto}>
          Você atingiu a sua meta diária
        </Text>
      )}
      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.botaoDark : styles.botaoLight,
        ]}
        onPress={adicionarAgua}
      >
        <Text style={styles.textoBotao}>
          Beber Água
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.botaoDark : styles.botaoLight,
        ]}
        onPress={removerAgua}
      >
        <Text style={styles.textoBotao}>
          Remover Água
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoReset]}
        onPress={resetarAgua}
      >
        <Text style={styles.textoBotao}>
          Resetar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.botaoTemaDark : styles.botaoTemaLight,
        ]}
        onPress={() => setDarkMode(!darkMode)}
      >
        <Text style={styles.textoBotao}>
          Trocar Tema
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  valor: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  darkContainer: {
    backgroundColor: '#0e063c',
  },
  lightContainer: {
    backgroundColor: '#ccf1f8',
  },
  darkText: {
    color: '#ffffff',
  },
  lightText: {
    color: '#000000',
  },
  metaAtingida: {
    color: 'blue',
  },
  metaTexto: {
    color: 'blue',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  botao: {
    padding: 20,
    borderRadius: 1000,
    width: 220,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoDark: {
    backgroundColor: '#075552',
  },
  botaoLight: {
    backgroundColor: '#1ac6b8',
  },
  botaoReset: {
    backgroundColor: '#627dd4',
  },
  botaoTemaLight: {
    backgroundColor: '#201b4d',
  },
  botaoTemaDark: {
    backgroundColor: '#70a6d2',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});