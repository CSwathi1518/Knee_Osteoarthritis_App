import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  const handleGo = () => {
    navigation.navigate('LoginScreen');
  };

  return (
    <View style={styles.container}>
      <Image source={require('./assets/logo.png')} style={styles.image} />
      <Text style={styles.welcomeText1}>“Unlocking the Hidden Threat”</Text>
      <Text style={styles.welcomeText2}>Delving into{'\n'}Knee{'\n'}Osteoarthritis</Text>
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.goButton} onPress={handleGo}>
          <Text style={styles.buttonText}>GO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#148c8c',
  },
  image: {
    width: width * 0.7,
    height: width * 0.7,
    resizeMode: 'cover',
    marginBottom: height * 0.03,
    marginTop: height * 0.10,
  },
  welcomeText1: {
    fontSize: width * 0.07,
    marginBottom: height * 0.02,
    fontWeight: 'bold',
    color: 'white',
    marginTop: height * 0.02,
  },
  welcomeText2: {
    fontSize: width * 0.08,
    marginBottom: height * 0.02,
    textAlign: 'center',
    color: 'black',
    fontWeight: 'bold',
    marginTop: height * 0.01,
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  goButton: {
    backgroundColor: '#ffffff',
    height: height * 0.05,
    width: width * 0.2,
    borderRadius: width * 0.040,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: height * 0.07,
    marginLeft: width * 0.04,
    marginRight: width * 0.04,
    elevation: 5,
  },
  buttonText: {
    color: '#148c8c',
    fontSize: width * 0.06,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
