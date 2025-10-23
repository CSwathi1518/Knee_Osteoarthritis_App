import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
  Image,
  Alert,
  TextInput,
  Modal,
  Platform,
  ScrollView // Import ScrollView component
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { ActionSheetProvider, useActionSheet } from '@expo/react-native-action-sheet';
import Slider from '@react-native-community/slider';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  return (
    <ActionSheetProvider>
      <ScrollView style={styles.scrollView}>
        <ImagePickerComponent />
      </ScrollView>
    </ActionSheetProvider>
  );
}

function ImagePickerComponent() {
  const [image, setImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [patientID, setPatientID] = useState('');
  const [jointSpaceWidth, setJointSpaceWidth] = useState('');
  const [grade, setGrade] = useState(null);
  const [showGradeOptions, setShowGradeOptions] = useState(false);
  const [osteophyte, setOsteophyte] = useState(null);
  const [sclerosis, setSclerosis] = useState(null);
  const [deformity, setDeformity] = useState(null);

  const { showActionSheetWithOptions } = useActionSheet();
  const navigation = useNavigation(); 

  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          alert('Sorry, we need camera roll permissions to make this work!');
        }
      }
    })();
  }, []);

  const showImagePickerOptions = () => {
    const options = ['Cancel', 'Take Photo', 'Choose from Library'];
    const cancelButtonIndex = 0;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
      },
      (buttonIndex) => {
        if (buttonIndex === 1) {
          pickFromCamera();
        } else if (buttonIndex === 2) {
          pickFromLibrary();
        }
      }
    );
  };

  const pickFromCamera = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.cancelled && result.assets.length > 0 && result.assets[0].uri) {
        setImage(result.assets[0].uri);
      } else {
        console.log('Image selection canceled or failed.');
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

  const pickFromLibrary = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.cancelled && result.assets.length > 0 && result.assets[0].uri) {
        setImage(result.assets[0].uri);
      } else {
        console.log('Image selection canceled or failed.');
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

  const handleUpload = async () => {
    if (!image) {
      Alert.alert('No image selected');
      return;
    }
  
    const uriParts = image.split('.');
    const fileType = uriParts[uriParts.length - 1];
    const formData = new FormData();
    formData.append('image', {
      uri: image,
      name: `photo.${fileType}`,
      type: `image/${fileType}`,
    });
    formData.append('patientID', patientID);
    formData.append('jointSpaceWidth', jointSpaceWidth);
    formData.append('grade', grade);
    formData.append('osteophyte', osteophyte);
    formData.append('sclerosis', sclerosis);
    formData.append('deformity', deformity);
  
    try {
      // Check if patient ID already exists in the database
      const existsResponse = await axios.get(`http://192.168.235.193/demo/jointspace.php?patientID=${patientID}`);
  
      if (existsResponse.data.status === 'exists') {
        // Show alert asking if user wants to update the data
        Alert.alert(
          'Patient ID already exists',
          'Do you want to update the data for this patient ID?',
          [
            {
              text: 'Yes',
              onPress: async () => {
                // Update the data
                const updateResponse = await axios.post('http://192.168.235.193/demo/jointspace.php', formData, {
                  headers: {
                    'Content-Type': 'multipart/form-data',
                  },
                });
  
                if (updateResponse.data.success) {
                  Alert.alert('Upload successful', updateResponse.data.message, [
                    {
                      text: 'OK',
                      onPress: () => navigation.goBack(),
                    },
                  ]);
                } else {
                  Alert.alert('Upload failed', updateResponse.data.message);
                }
              },
            },
            {
              text: 'No',
              onPress: () => console.log('Update cancelled'),
            },
          ],
          { cancelable: false }
        );
        return;
      }
  
      // If patient ID doesn't exist, proceed with uploading the data
      const uploadResponse = await axios.post('http://192.168.235.193/demo/jointspace.php', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
  
      if (uploadResponse.data.success) {
        Alert.alert('Upload successful', uploadResponse.data.message, [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert('Upload failed', uploadResponse.data.message);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      Alert.alert('Upload failed', 'An error occurred during the upload.');
    }
  };

  const toggleGradeOptions = () => {
    setShowGradeOptions(!showGradeOptions);
  };

  const selectGrade = (selectedGrade) => {
    setGrade(selectedGrade);
    setShowGradeOptions(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Patient ID"
        value={patientID}
        onChangeText={setPatientID}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.imagePickerContainer}
        onPress={image ? undefined : showImagePickerOptions} // Disable onPress when image is selected
      >
        {image ? (
          <Image
            source={{ uri: image }}
            style={[
              styles.image,
              {
                transform: [
                  { scale: zoomLevel < 1 ? 1 : zoomLevel }  // Ensure minimum scale is 1 (original size)
                ]
              }
            ]}
          />
        ) : (
          <>
            <Ionicons name="image" size={Dimensions.get('window').width * 0.5} color="#CCCCCC" />
            <Text style={styles.uploadText}>Upload image</Text>
          </>
        )}
      </TouchableOpacity>

      {image && (
        <View style={styles.zoomContainer}>
          <Text style={styles.zoomText}>Zoom</Text>
          <Slider
            style={styles.slider}
            minimumValue={0.5}  // New minimum value for zoom out
            maximumValue={3}
            value={zoomLevel}
            onValueChange={(value) => setZoomLevel(value)}
            minimumTrackTintColor="#148c8c"
            maximumTrackTintColor="#000000"
            thumbTintColor="#148c8c"
          />
        </View>
      )}

      {image && (
        <>
          <View style={styles.optionsContainer1}>
            <Text style={styles.optionText}>Joint Space Width</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter"
              value={jointSpaceWidth}
              onChangeText={setJointSpaceWidth}
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.label}>Osteophyte</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[styles.optionButton, osteophyte === 'Yes' && styles.selectedOptionButton]}
              onPress={() => setOsteophyte('Yes')}
            >
              <Text style={styles.optionText}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, osteophyte === 'No' && styles.selectedOptionButton]}
              onPress={() => setOsteophyte('No')}
            >
              <Text style={styles.optionText}>No</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Sclerosis</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[styles.optionButton, sclerosis === 'Yes' && styles.selectedOptionButton]}
              onPress={() => setSclerosis('Yes')}
            >
              <Text style={styles.optionText}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, sclerosis === 'No' && styles.selectedOptionButton]}
              onPress={() => setSclerosis('No')}
            >
              <Text style={styles.optionText}>No</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Deformity</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[styles.optionButton, deformity === 'Yes' && styles.selectedOptionButton]}
              onPress={() => setDeformity('Yes')}
            >
              <Text style={styles.optionText}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, deformity === 'No' && styles.selectedOptionButton]}
              onPress={() => setDeformity('No')}
            >
              <Text style={styles.optionText}>No</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.optionsContainer}>
            <Text style={styles.optionText}>Grade</Text>
            <TouchableOpacity style={styles.selectButton} onPress={toggleGradeOptions}>
              <Text style={styles.selectButtonText}>{grade ? `Grade ${grade}` : 'Select'}</Text>
            </TouchableOpacity>
            {showGradeOptions && (
              <Modal
                transparent={true}
                visible={showGradeOptions}
                animationType="fade"
                onRequestClose={() => setShowGradeOptions(false)}
              >
                <TouchableOpacity
                  style={styles.modalBackground}
                  onPress={() => setShowGradeOptions(false)}
                >
                  <View style={styles.modalContainer}>
                    {[0, 1, 2, 3, 4].map((g) => (
                      <TouchableOpacity
                        key={g}
                        style={styles.dropdownOption}
                        onPress={() => selectGrade(g)}
                      >
                        <Text style={styles.dropdownText}>{`Grade ${g}`}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </TouchableOpacity>
              </Modal>
            )}
          </View>
        </>
      )}

      {image && (
        <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
          <Text style={styles.uploadButtonText}>Upload</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: Dimensions.get('window').height * 0.09,
  },
  imagePickerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Dimensions.get('window').width * 0.9,
    height: Dimensions.get('window').width * 1.3,
    borderRadius: Dimensions.get('window').width * 0.02,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#148c8c',
    overflow: 'hidden',
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  uploadText: {
    fontSize: Dimensions.get('window').width * 0.05,
    fontWeight: '200',
    color: '#148c8c',
    marginTop: Dimensions.get('window').height * 0.1,
    marginBottom: Dimensions.get('window').height * 0.1,
  },
  input: {
    height: 40,
    borderColor: '#148c8c',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginVertical: 10,
    width: '90%',
    backgroundColor: '#FFFFFF',
  },
  optionsContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    paddingVertical: 5,
    width: '80%',
  },
  optionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    paddingVertical: 5,
    width: '60%',
  },
  optionText: {
    flex: 1,
    fontSize: 18,
    color: '#333',
  },
  optionButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 5,
    borderColor: '#148c8c',
    borderWidth: 1,
    borderRadius: 8,
    marginRight: 5,
    alignItems: 'center',
  },
  selectedOptionButton: {
    backgroundColor: '#148c8c',
  },
  textInput: {
    flex: 1,
    borderColor: '#148c8c',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
  },
  selectButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#148c8c',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#148c8c',
  },
  zoomContainer: {
    width: '30%',
    marginTop: 20,
    alignItems: 'center',
  },
  zoomText: {
    fontSize: 18,
    color: '#000',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  uploadButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#148c8c',
    borderRadius: 5,
  },
  uploadButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 470,
    paddingLeft: 200,
  },
  modalContainer: {
    width: '60%',
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 5,
    borderWidth: 1,
    borderColor: '#148c8c',
  },
  dropdownOption: {
    padding: 5,
  },
  dropdownText: {
    fontSize: 18,
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: '10%',
    fontSize: 18,
    color: '#333',
    marginTop: 10,
    marginBottom: 5,
  },
});

