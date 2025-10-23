import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ScrollView, Dimensions, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const NewPatientScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    patientID: '',
    patientname: '',
    Age: '',
    Gender: '',
    contactnumber: '',
  });

  const handleBack = () => {
    console.log("Navigating back...");
    navigation.goBack();
  };

  const handleSave = () => {
    if (!formData.patientID || !formData.patientname || !formData.Age || !formData.Gender || !formData.contactnumber) {
      Alert.alert('Error', 'Please provide all the information.');
      return;
    }

    // Check if patient ID already exists
    fetch(`http://192.168.235.193/demo/checkPatientID.php?patientID=${formData.patientID}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        if (data.exists) {
          Alert.alert('Error', `Patient ID ${formData.patientID} already exists. Please provide a new ID.`);
        } else {
          // Proceed to save patient data
          savePatientData();
        }
      })
      .catch(error => {
        console.error('Error checking patient ID:', error);
        Alert.alert('Error', 'Failed to check patient ID. Please try again later.');
      });
  };

  const savePatientData = () => {
    fetch('http://192.168.235.193/demo/newpatient.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then(response => response.json())
      .then(data => {
        if (data.success === false) {
          Alert.alert('Error', data.message);
        } else {
          Alert.alert('Success', 'Submitted successfully', [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]);
          console.log("Patient added successfully");
        }
      })
      .catch(error => {
        console.error('Error:', error);
        Alert.alert('Error', 'Failed to save patient data. Please try again later.');
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={handleBack}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.newText}>Add New Patient</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.inputContainer}>
          <Text style={styles.enterText}>Enter Patient Details</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Patient ID"
            onChangeText={text => setFormData({ ...formData, patientID: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Patient Name"
            onChangeText={text => setFormData({ ...formData, patientname: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Age"
            onChangeText={text => setFormData({ ...formData, Age: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Gender"
            onChangeText={text => setFormData({ ...formData, Gender: text })}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Contact Number"
            onChangeText={text => setFormData({ ...formData, contactnumber: text })}
          />
        </View>
        <TouchableOpacity style={styles.save} onPress={handleSave}>
          <Text style={styles.saveText}>Submit</Text>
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
    backgroundColor: '#fff',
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
    fontSize: Dimensions.get('window').width * 0.07,
    fontWeight: 'bold',
    color: '#000',
    marginTop: Dimensions.get('window').height * 0.05,
    marginBottom: Dimensions.get('window').height * 0.013,
    alignSelf: 'center',
    marginLeft: Dimensions.get('window').width * 0.14,
  },
  enterText: {
    fontSize: Dimensions.get('window').width * 0.06,
    fontWeight: 'semibold',
    color: '#000',
    marginTop: Dimensions.get('window').height * 0.1,
    marginBottom: Dimensions.get('window').height * 0.01,
    alignSelf: 'center',
    marginLeft: Dimensions.get('window').width * 0.01,
  },
  scrollContent: {
    alignItems: 'center',
    paddingTop: windowHeight * 0.15,
    paddingBottom: windowHeight * 0.05,
  },
  SaveText: {
    fontSize: windowWidth * 0.06,
    fontWeight: '700',
    color: 'white',
    marginBottom: windowHeight * 0.02,
    top: -windowHeight * 0.010,
    left: -windowWidth * 0.17,
  },
  inputContainer: {
    alignItems: 'center',
    marginTop: windowHeight * -0.09,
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
    opacity: 4,
  },
  save: {
    width: windowWidth * 0.37,
    height: windowHeight * 0.06,
    borderRadius: windowWidth * 0.054,
    backgroundColor: '#148c8c',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: windowHeight * 0.05,
    elevation: 10,
  },
  saveText: {
    color: 'black',
    fontSize: windowWidth * 0.058,
    fontWeight: 'semibold',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginLeft: Dimensions.get('window').width * 0.04,
    marginTop: Dimensions.get('window').height * 0.04,
  },
});

export default NewPatientScreen;
