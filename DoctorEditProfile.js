import React, { useState, useEffect } from 'react';
import { View, Button, TextInput, StyleSheet, Text, ScrollView, Alert, Dimensions, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const DoctorEditProfile = ({ route }) => {
  const { username, password } = route.params;
  const navigation = useNavigation();

  const [patient, setPatient] = useState({
    username:'',
    doctorName: '',
    contactNumber: '',
    gender: '',
    age: '',
    department: '',
    password: password
  });

  useEffect(() => {
    // Fetch doctor details based on the provided username
    fetchDoctorDetails();
  }, []);
  
  useEffect(() => {
    // Set the password received from route params
    setPatient({ ...patient, password: password });
  }, [password]); // Include password in the dependency array
  

  const fetchDoctorDetails = async () => {
    try {
      const response = await fetch(`http://192.168.235.193/demo/edit.php?username=${username}`);
      const responseData = await response.json();
      setPatient(responseData); // Set the fetched doctor details in state
    } catch (error) {
      console.error('Error fetching doctor details:', error);
    }
  };

  const handleSubmit = async () => {
    // Check if all fields are filled
    if (Object.values(patient).some(value => value === '')) {
      Alert.alert('Error', 'Please provide all the information');
      return;
    }
  
    try {
      const formData = new FormData();
      formData.append('username', username); // Use the username for identification
      formData.append('doctorName', patient.doctorName);
      formData.append('gender', patient.gender);
      formData.append('age', patient.age);
      formData.append('department', patient.department);
      formData.append('contactNumber', patient.contactNumber);
      formData.append('password', patient.password);
  
      const response = await fetch('http://192.168.235.193/demo/edit.php', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
  
      const responseData = await response.json();
  
      if (response.ok) {
        Alert.alert('Success', responseData.message);
        navigation.goBack();
      }
    } catch (error) {
      console.error('Submission Error:', error);
    }
  };  

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={handleBack}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.formContainer}>
        <Text style={styles.listText}>Edit Profile</Text>
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Doctor ID"
          value={patient.username}
          editable={false} // Set editable to false to make the field non-editable
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Doctor Name"
          value={patient.doctorName}
          onChangeText={(text) => setPatient({ ...patient, doctorName: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Age"
          value={patient.age}
          onChangeText={(text) => setPatient({ ...patient, age: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Gender"
          value={patient.gender}
          onChangeText={(text) => setPatient({ ...patient, gender: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Department"
          value={patient.department}
          onChangeText={(text) => setPatient({ ...patient, department: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Contact Number"
          value={patient.contactNumber}
          onChangeText={(text) => setPatient({ ...patient, contactNumber: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: '#87C8C8' }]}
          placeholder="Password"
          value={patient.password}
          onChangeText={text => setPatient({ ...patient, password: text })} // Corrected from setFormData to setPatient
        />

        <View style={styles.buttonContainer}>
          <Button title="Save" onPress={handleSubmit} color="#148c8c" fontWeight="bold" />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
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
    marginTop: Dimensions.get('window').height * 0.05,
    marginLeft: Dimensions.get('window').width * 0.19,
  },
  listText: {
    fontSize: Dimensions.get('window').width * 0.08,
    fontWeight: 'semibold',
    color: '#000',
    marginTop: Dimensions.get('window').height * -0.01,
    marginBottom: Dimensions.get('window').height * 0.020,
    alignSelf: 'center',
    marginLeft: Dimensions.get('window').width * 0.001,
  },
  formContainer: {
    alignItems: 'center',
    top: height * 0.02,
  },
  input: {
    width: width * 0.8,
    height: height * 0.05,
    borderColor: '#148c8c',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: 10,
    borderRadius: 10,
  },
  buttonContainer: {
    marginTop: height * 0.06,
    width: width * 0.25,
    borderRadius: 10,
    overflow: 'hidden',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginLeft: Dimensions.get('window').width * -0.04,
    marginTop : Dimensions.get('window').height * -0.03,
  },
});

export default DoctorEditProfile;