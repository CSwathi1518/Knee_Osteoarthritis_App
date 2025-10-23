// ViewHistoryScreen
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ViewHistoryScreen = ({ route }) => {
  const { patientID } = route.params;
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    fetchXRayImages(patientID);
  }, [patientID]);

  const fetchXRayImages = (patientID) => {
    fetch(`http://192.168.235.193/demo/jointspace.php?patientID=${patientID}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        if (data.status === 'no_data') {
          setMessage(data.message);
        } else if (Array.isArray(data)) {
          setRecords(data);
        } else {
          setMessage('Error fetching data: ' + (data.message || 'No data found'));
        }
      })
      .catch(error => {
        setMessage('Error fetching data: ' + error.message);
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Details for Patient ID: {patientID}</Text>
      {message ? (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>{message}</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {records.map((record, index) => (
            <View key={index} style={styles.recordContainer}>
              <Text style={styles.text}>Patient ID: {record.patientID}</Text>
              <Image source={{ uri: `http://192.168.235.193/demo/${record.image}` }} style={styles.image} />
              <Text style={styles.text}>Joint Space Width: {record.joint_space_width}</Text>
              <Text style={styles.text}>Grade: {record.grade}</Text>
              <Text style={styles.text}>Osteophyte: {record.Osteophyte}</Text>
              <Text style={styles.text}>Sclerosis: {record.Sclerosis}</Text>
              <Text style={styles.text}>Deformity: {record.Deformity}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Dimensions.get('window').height * 0.03,
  },
  title: {
    fontSize: Dimensions.get('window').width * 0.06,
    fontWeight: 'bold',
    marginBottom: Dimensions.get('window').height * 0.03,
  },
  messageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  messageText: {
    fontSize: Dimensions.get('window').width * 0.05,
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  recordContainer: {
    marginBottom: Dimensions.get('window').height * 0.03,
    padding: Dimensions.get('window').width * 0.05,
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    width: '90%',
    borderWidth: 1,
    borderColor: '#148c8c',
  },
  text: {
    fontSize: Dimensions.get('window').width * 0.04,
    marginBottom: Dimensions.get('window').height * 0.01,
  },
  image: {
    width: Dimensions.get('window').width * 0.8,
    height: Dimensions.get('window').height * 0.4,
    resizeMode: 'contain',
    marginBottom: Dimensions.get('window').height * 0.03,
    borderWidth: 1,
    borderColor: '#148c8c',
    borderRadius: 10,
  },
  backButton: {
    backgroundColor: '#148c8c',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: Dimensions.get('window').width * 0.04,
  },
});

export default ViewHistoryScreen;
