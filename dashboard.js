import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const Dashboard = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { username } = route.params;

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleDoctorLogoClick = () => {
    navigation.navigate('DoctorProfileScreen', { username: username });
  };

  const handleUploadImage = () => {
    navigation.navigate('ImageDisplayScreen'); // Navigate to the screen for uploading images
  };

  const handleListOfPatients = () => {
    navigation.navigate('ListOfPatientsScreen'); // Navigate to the screen for list of patients
  };

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={handleGoBack}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.iconContainer} onPress={handleDoctorLogoClick}>
        <Image source={require('./assets/doctor.png')} style={styles.icon} />
        <Text style={styles.iconText}>Profile</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Knee-OA</Text>

      <View style={styles.newContainer}>
        <TouchableOpacity style={styles.button1} onPress={handleListOfPatients}>
          <Image source={require('./assets/patientdetails.png')} style={styles.buttonIcon1} />
          <Text style={styles.buttonText1}>List Of Patients </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button2} onPress={handleUploadImage}>
          <Image source={require('./assets/folder.png')} style={styles.buttonIcon2} />
          <Text style={styles.buttonText2}>Upload Images</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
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
  title: {
    fontSize: 37,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 30,
  },
  iconContainer: {
    position: 'absolute',
    top: 80,
    right: 30,
    zIndex: 1,
  },
  icon: {
    width: 50,
    height: 50,
  },
  iconText: {
    color: 'black',
    fontSize: 14,
    marginTop: 5,
    marginLeft: 6,
  },
  newContainer: {
    marginTop: 10,
    marginBottom: 100,
    padding: 10,
    backgroundColor: '#148c8c',
    borderRadius: 50,
    borderColor: 'black',
    borderWidth: 1,
    width: 310,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button1: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 250,
    height: 80,
    borderRadius: 15,
    borderColor: 'black',
    borderWidth: 1,
    marginVertical: 10,
    justifyContent: 'center',
    marginTop: 10,
  },
  button2: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 250,
    height: 80,
    borderRadius: 15,
    borderColor: 'black',
    borderWidth: 1,
    marginVertical: 10,
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonIcon1: {
    width: 51,
    height: 49,
    marginRight: 20,
  },
  buttonIcon2: {
    width: 51,
    height: 49,
    marginRight: 20,
  },
  buttonText1: {
    color: 'black',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonText2: {
    color: 'black',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
    position: 'absolute',
    top: Dimensions.get('window').height * -0.05,
    left: Dimensions.get('window').width * 0.04,
    zIndex: 1,
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});

export default Dashboard;
