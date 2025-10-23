import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ForgotPasswordScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

  const handleForgotPassword = () => {
    // Check if email is provided
    if (!email) {
      showAlert('Please provide your email');
      return;
    }

    // Your forgot password API URL
    const forgotPasswordApiUrl = 'http://172.18.25.22/demo/forgotpassword.php';
    // Make a POST request to the forgot password API
    fetch(forgotPasswordApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })
      .then(response => {
        // Check if response is not OK
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Forgot Password Response:', data);
        if (data.status === 'success') {
          showAlert('Your password has been sent to your email.');
        } else {
          showAlert('Email not found. Please check your email and try again.');
        }
      })
      .catch(error => {
        console.error('Forgot Password Error:', error);
        showAlert('Failed to retrieve password. Please try again later.');
      });
  };

  const showAlert = (message) => {
    Alert.alert('Status', message);
  };

  return (
      <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={handleBack}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.newText}>Knee-OA</Text>
      </View>
          <View style={styles.logoContainer}>
            <Image
              style={styles.logoImage}
              source={require('./assets/knee2.png')} // Replace with your local image path
            />
          </View>
        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={(text) => setEmail(text)}
          value={email}
        />
        <TouchableOpacity style={styles.button} onPress={handleForgotPassword}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',  
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    height: Dimensions.get('window').height * 0.15,
    backgroundColor: '#fff',
    paddingHorizontal: Dimensions.get('window').width * 0.04,
  },
  newText: {
    fontSize: Dimensions.get('window').width * 0.08,
    fontWeight: 'bold',
    color: '#000',
    marginTop: Dimensions.get('window').height * -0.001,
    marginBottom: Dimensions.get('window').height * 0.1,
    alignSelf: 'center',
    marginLeft: Dimensions.get('window').width * 0.2,
  },
  input: {
    height: 40,
    width: '70%',
    borderColor: 'black',
    borderWidth: 1,
    marginBottom: 50,
    paddingLeft: 10,
    backgroundColor: '#87C8C8',
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#148C8C',
    padding: 10,
    borderRadius: 8,
    borderColor: 'black',
    borderWidth: 1,
    marginTop: 10,
    marginBottom: 150,
    opacity: 0.8,
    width: 125,
    height: 56,
  },
  buttonText: {
    color: 'black',
    fontSize: 24,
    fontWeight: 'semibold',
    textAlign: 'center',
  },
  logoContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  logoImage: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginLeft: Dimensions.get('window').width * 0.04,
    marginTop : Dimensions.get('window').height * 0.01,
    marginBottom : Dimensions.get('window').height * 0.2,
  },
});

export default ForgotPasswordScreen;
