import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ScrollView, Dimensions, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SignupScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    username: '',
    doctorName: '',
    age: '',
    gender: '',
    department: '',
    contactNumber: '',
    password: ''
  });

  const handleBack = () => {
    console.log("Navigating back...");
    navigation.goBack();
  };

  const handleSignup = () => {
    if (!formData.username || !formData.password || !formData.doctorName || !formData.age || !formData.gender || !formData.department || !formData.contactNumber) {
      Alert.alert('Error', 'Please provide all the information.');
      return;
    }

    const filteredFormData = Object.fromEntries(
      Object.entries(formData).filter(([key, value]) => {
        if (key === 'age' || key === 'contactNumber') {
          return value !== '' ? [key, value] : [key, null];
        }
        return value !== '';
      })
    );

    fetch('http://192.168.235.193/demo/signup.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filteredFormData),
    })
      .then(response => response.json())
      .then(data => {
        if (data.success === false) {
          Alert.alert('Error', data.message);
        } else {
          Alert.alert('Success', 'Registration successful');
          console.log("User signed up successfully");
              // Navigate to ProfileScreen after successful signup
          console.log("Password received:", formData.password);
           // Navigate to ProfileScreen after successful signup
              navigation.navigate('DoctorEditProfile', { username: formData.username, password: formData.password });

        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={handleBack}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
      </View>
      <Image source={require('./assets/knee1.png')} style={styles.topImage} />
      <Text style={styles.newText}>Knee-OA</Text>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Doctor ID"
            onChangeText={text => setFormData({ ...formData, username: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Doctor Name"
            onChangeText={text => setFormData({ ...formData, doctorName: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Age"
            onChangeText={text => setFormData({ ...formData, age: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Gender"
            onChangeText={text => setFormData({ ...formData, gender: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Department"
            onChangeText={text => setFormData({ ...formData, department: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Contact Number"
            onChangeText={text => setFormData({ ...formData, contactNumber: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Password"
            secureTextEntry={true}
            onChangeText={text => setFormData({ ...formData, password: text })}
          />
        </View>
        <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
          <Text style={styles.signupButtonText}>Signup</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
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
    marginTop: Dimensions.get('window').height * 0.01,
    marginBottom: Dimensions.get('window').height * 0.001,
    alignSelf: 'center',
    marginLeft: Dimensions.get('window').width * 0.02,
  },
  topImage: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
    marginBottom: Dimensions.get('window').height * 0.01,
    alignSelf: 'center',
    marginTop: Dimensions.get('window').height * 0.01,
},
  scrollContent: {
    alignItems: 'center',
    paddingTop: windowHeight * 0.10,
    paddingBottom: windowHeight * 0.3,
  },
  signupText: {
    fontSize: windowWidth * 0.06,
    fontWeight: '700',
    color: 'white',
    marginBottom: windowHeight * 0.02,
    top: -windowHeight * 0.010,
    left: -windowWidth * 0.12,
  },    
  inputContainer: {
    alignItems: 'center',
    marginTop: windowHeight * -0.1,
    marginBottom: windowHeight * 0.1,
  },
  textInput: {
    width: windowWidth * 0.8,
    height: windowHeight * 0.05,
    borderRadius: windowWidth * 0.02,
    borderWidth: 1,
    backgroundColor: '#87C8C8',
    borderColor: '#148c8c',
    marginTop: windowHeight * 0.01,
    marginBottom: windowHeight * 0.01,
    paddingLeft: windowWidth * 0.04,
    opacity: 0.5,
  },
  signupButton: {
    width: windowWidth * 0.27,
    height: windowHeight * 0.05,
    borderRadius: 15,
    backgroundColor: '#148c8c',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
    marginBottom: 30,
    elevation: 20,
  },
  signupButtonText: {
    color: '#000',
    fontSize: windowWidth * 0.04,
    fontWeight: 'bold',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginLeft: Dimensions.get('window').width * 0.04,
    marginTop : Dimensions.get('window').height * 0.04,
  },
});

export default SignupScreen;