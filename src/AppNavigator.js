import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { withIAPContext } from "react-native-iap";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from './config';

import HomeScreen from './screens/HomeScreen';
import OnboardingScreen from './screens/Onboarding/OnboardingScreen';
import LoginWithOtp from './screens/Login/LoginWithOtp';
import LoadingScreen from './screens/LoadingScreen';
import Lessons from './screens/Lessons';
import Purchase from './screens/Purchase';
import LessonScreen from './screens/LessonScreen';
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
    // <RecordProvider>
    //   <MetronomeProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={initialRouteName}>
            <Stack.Screen name="Onboarding Screen" component={OnboardingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} options={{ headerShown: false }} />
            <Stack.Screen name="All Levels Screen" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Level" component={Lessons} options={{ headerShown: false }} />
            <Stack.Screen name="Lesson" component={LessonScreen} options={{ headerShown: false }} />
            <Stack.Screen name="subscriptions" component={Purchase} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
    //   </MetronomeProvider>
    // </RecordProvider>
  );
};


export default Main;