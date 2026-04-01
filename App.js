import { StyleSheet, Text, View, Image, Dimensions, StatusBar, TouchableOpacity, Alert } from 'react-native';

const windowWidth = Dimensions.get('window').width;

export default function App() {

  const abrirLink = () => {
    Linking.openURL('https://www.google.com');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.card}>

        <View >
          <Text style={styles.numText}>95</Text>
        </View>

        <Image 
          source={{ uri: 'https://imgs.search.brave.com/DWAZZHDfpsOEwH8jnUQD0TlvlDO15UV0w7OtwX2wJwE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzIzL2Qz/L2EzLzIzZDNhMzVl/YjRlOGQwZjRhMTZk/MTNiNzQzYTkzNmFh/LmpwZw' }} 
          style={styles.logo}
        />

        <Text style={styles.title}>Relâmpago McQueen</Text>

        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>

        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>
        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>
        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>
        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>
        <Text style={styles.description}>
          Um carro de corrida lendário da Pixar, conhecido por sua velocidade,
          carisma e evolução ao longo dos filmes.
        </Text>

        <TouchableOpacity style={styles.button} onPress={abrirLink}>
          <Text style={styles.buttonText}>Acelerar</Text>
          
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#510101',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#850505',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    position: 'relative',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },

  numText: {
    fontWeight: 'bold',
    color: '#facc15',
  },

  logo: {
    width: windowWidth * 0.8,
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#facc15',
    marginBottom: 10,
  },

  description: {
    fontSize: 16,
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#facc15',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  buttonText: {
    fontWeight: 'bold',
    color: '#000',
    fontSize: 16,
  },
});
