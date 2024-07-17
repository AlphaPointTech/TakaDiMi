import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from './config';
import { RecordProvider } from './Context/RecordContext';
import HomeScreen from './screens/HomeScreen';
import OnboardingScreen from './screens/Onboarding/OnboardingScreen';
import LoginWithOtp from './screens/Login/LoginWithOtp';
import LoadingScreen from './screens/LoadingScreen';
import Levels from './screens/Levels';
import Purchase from './screens/Purchase';
import LessonWithoutMetronome from './screens/LessonWithoutMetronome';
import LessonWithMetronome from './screens/LessonWithMetronome';
import FeedbackScreen from './screens/feedbackScreen';
const Stack = createStackNavigator();

const Main = () => {

  const [initialRouteName, setInitialRuteName] = useState('');

  useEffect(() => {
    const retriveOrStore = async () => {
      try {
        const [launchedValue, Token, LoginedValue] = await Promise.all([AsyncStorage.getItem('launched'), AsyncStorage.getItem('token'), AsyncStorage.getItem('logined')]);
        if (launchedValue !== null) {
          
          if (LoginedValue === null || Token === null) {
            setInitialRuteName('LoginWithOtp');
          } else {
            console.log("LoginedValue:", LoginedValue, "Token:", Token);
            try {
              const res = await fetch(
                `${API_BASE_URL}/verify_user_token`,
                {
                  method: 'POST',
                  body: JSON.stringify({ "mobile": LoginedValue, "token": Token }),
                  headers: {
                    "Accept": "*/*",
                    "Content-Type": "application/json"
                  }
                },
              );
              const resData = await res.json();
              console.log("Response:", resData);
              if (resData.signin) {
                setInitialRuteName('All Levels Screen');
              }
              else {
                setInitialRuteName('LoginWithOtp');
              }
            } catch (err) {
              console.log(err.message);
              setInitialRuteName('LoginWithOtp');
            }
          }
        }
        else {
          console.log("no data")
          await AsyncStorage.setItem('launched', 'Yes');
          setInitialRuteName('Onboarding Screen')
        }
      } catch (error) {
        console.log("Error", error);
        // Error retrieving data
      }
    }
    retriveOrStore();
    // setInitialRuteName('Onboarding Screen');
  }, [])

  if (!initialRouteName) {
    return <LoadingScreen />;
  }

  return (
      <RecordProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={initialRouteName}>
            <Stack.Screen name="Onboarding Screen" component={OnboardingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} options={{ headerShown: false }} />
            <Stack.Screen name="All Levels Screen" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Level" component={Levels} options={{ headerShown: false }} />
            <Stack.Screen name="Lesson Without Metronome" component={LessonWithoutMetronome} options={{ headerShown: false }} />
            <Stack.Screen name="FeedbackScreen" component={FeedbackScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Lesson With Metronome" component={LessonWithMetronome} options={{ headerShown: false }} />

            <Stack.Screen name="subscriptions" component={Purchase} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </RecordProvider>
  );
};


export default Main;