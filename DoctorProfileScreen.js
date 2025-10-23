import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const DoctorProfileScreen = ({ route }) => {
  const { username, } = route.params; 
  const navigation = useNavigation();
  const [doctorDetails, setDoctorDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleEditProfilePress = () => {
    navigation.navigate('DoctorEditProfile', { username: username });
  };

  const fetchDoctorDetails = () => {
    setLoading(true);
    fetch(`http://192.168.235.193/demo/viewprofile.php?username=${username}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        if (data) {
          setDoctorDetails(data);
          setLoading(false);
        } else {
          setError('No data found');
          setLoading(false);
        }
      })
      .catch(error => {
        console.error('Error fetching doctor details:', error);
        setError('Error fetching data');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDoctorDetails();

    // Cleanup function
    return () => {
      // Any cleanup code if needed
    };
  }, [username]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDoctorDetails();
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.backArrowContainer} onPress={() => navigation.goBack()}>
          <Image source={require('./assets/left arrow.png')} style={styles.backArrowImage} />
          <Text style={styles.listText}>Doctor Profile</Text>
        </TouchableOpacity>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#148c8c" />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : doctorDetails ? (
        <ScrollView style={styles.scrollView}>
          <View style={styles.detailsContainer}>
            <Text style={styles.detail}>Doctor ID         :   {username}</Text>
            <Text style={styles.detail}>Doctor Name  :   {doctorDetails.doctorName}</Text>
            <Text style={styles.detail}>Age                   :   {doctorDetails.age}</Text>
            <Text style={styles.detail}>Gender             :   {doctorDetails.gender}</Text>
            <Text style={styles.detail}>Department     :   {doctorDetails.department}</Text>
            <Text style={styles.detail}>Contact            :   {doctorDetails.contactNumber}</Text>
          </View>
        </ScrollView>
      ) : null}
      <View style={styles.editProfileButtonContainer}>
        <TouchableOpacity style={styles.editProfileButton} onPress={handleEditProfilePress}>
          <Text style={styles.editProfileButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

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
    height: height * 0.15,
    backgroundColor: '#fff',
    paddingHorizontal: width * 0.04,
  },
  listText: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    color: '#000',
    marginTop: height * -0.04,
    marginBottom: height * 0.090,
    alignSelf: 'center',
    marginLeft: width * 0.19,
  },
  scrollView: {
    flex: 1,
  },
  detailsContainer: {
    marginTop: height * 0.1,
    paddingHorizontal: width * 0.05,
  },
  detail: {
    fontSize: height * 0.025,
    color: '#2A2E3B',
    marginBottom: height * 0.04,
    marginLeft: width * 0.1,
  },
  errorText: {
    fontSize: height * 0.022,
    color: 'red',
    textAlign: 'center',
  },
  editProfileButtonContainer: {
    alignItems: 'center',
  },
  editProfileButton: {
    backgroundColor: '#148c8c',
    width: width * 0.4, // Adjust according to your requirement
    borderRadius: width * 0.05, // Adjust according to your requirement
    paddingVertical: height * 0.015, // Adjust according to your requirement
    paddingHorizontal: width * 0.05, // Adjust according to your requirement
    marginBottom: height * 0.25,
  },
  editProfileButtonText: {
    color: '#fff',
    left: width * 0.05, // Adjust according to your requirement
    fontSize: height * 0.024,
    fontWeight: 'bold',
  },
  backArrowContainer: {
    backgroundColor: 'transparent',
  },
  backArrowImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginLeft: width * 0.04,
    marginTop : height * 0.18,
  },
});

export default DoctorProfileScreen;
