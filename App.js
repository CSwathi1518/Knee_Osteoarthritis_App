import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './WelcomeScreen';
import LoginScreen from './LoginScreen';
import Dashboard from './dashboard';
import DoctorProfileScreen from './DoctorProfileScreen';
import DoctorEditProfile from './DoctorEditProfile';
import ListOfPatientsScreen from './ListOfPatientsScreen';
import NewPatientScreen from './NewPatientScreen';
import SignUpScreen from './SignUpScreen';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import ImageDisplayScreen from './ImageDisplayScreen';
import ViewHistoryScreen from './ViewHistoryScreen';

const Stack = createStackNavigator();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    // Your login logic here
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    // Your logout logic here
    setIsLoggedIn(false);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LoginScreen">
          {(props) => <LoginScreen {...props} handleLogin={handleLogin} />}
        </Stack.Screen>
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
        <Stack.Screen name="Dashboard">
          {(props) => <Dashboard {...props} handleLogout={handleLogout} />}
        </Stack.Screen>
        <Stack.Screen name="DoctorProfileScreen" component={DoctorProfileScreen} />
        <Stack.Screen name="DoctorEditProfile" component={DoctorEditProfile} />
        <Stack.Screen name="ListOfPatientsScreen" component={ListOfPatientsScreen} />
        <Stack.Screen name="NewPatientScreen" component={NewPatientScreen} />
        <Stack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
        <Stack.Screen name="ImageDisplayScreen" component={ImageDisplayScreen} />
        <Stack.Screen name="ViewHistoryScreen" component={ViewHistoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;