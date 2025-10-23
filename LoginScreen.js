import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  const handleLogin = () => {
    // Check if username and password are provided
    if (!username || !password) {
      showAlert('Please enter both username and password.');
      return;
    }

    // Your login API URL
    const loginApiUrl = 'http://192.168.235.193/demo/project.php';

    // Make a POST request to the login API
    fetch(loginApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username: username, password: password }),
    })
      .then(response => response.text())  // Log the response text
      .then(responseText => {
        console.log('Response Text:', responseText);
        try {
          const data = JSON.parse(responseText);
          console.log('Parsed JSON:', data);
          if (data.status === 'success') {
            showAlert('Login successful!');
            navigation.navigate('Dashboard', { username: username });
          } else {
            showAlert('Invalid username or password. Please try again.');
          }
        } catch (error) {
          console.error('JSON Parse Error:', error);
          showAlert('Error parsing server response. Please try again later.');
        }
      })
      .catch(error => {
        console.error('Login Error:', error);
        showAlert('Login failed. Please try again later.');
      });
  };

  const showAlert = (message) => {
    Alert.alert('Status', message);
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          style={styles.logoImage}
          source={require('./assets/knee.png')} // Replace with your local image path
        />
      </View>

      <Text style={styles.title}> Knee-OA </Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        onChangeText={(text) => setUsername(text)}
        value={username}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        onChangeText={(text) => setPassword(text)}
        value={password}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('SignUpScreen')}>
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('ForgotPasswordScreen')}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 40,
    color: 'black',
  },
  input: {
    height: 49,
    width: 290,
    borderColor: 'black',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 10,
    backgroundColor: '#87C8C8',
    borderRadius: 10,
  },
  button: {
    backgroundColor: '#148c8c',
    padding: 8,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 10,
    width: 125,
    height: 52,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 22,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  signUpText: {
    color: 'black',
    marginTop: 20,
    fontSize: 24,
    fontWeight: 'bold',
  },
  forgotPasswordText: {
    color: 'black',
    marginTop: 20,
    fontSize: 17,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoImage: {
    width: 159,
    height: 165,
    resizeMode: 'contain',
  },
});

export default LoginScreen;
