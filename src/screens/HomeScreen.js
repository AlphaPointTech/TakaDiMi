import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import COLORS from '../constants/colors';
import Header from '../components/Header';
import PurchaseComponent from '../components/PurchaseComponent';
import CurrentLevel from '../components/CurrentLesson';
import AllLessons from '../components/AllLessons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_BASE_URL} from '../config';
import {useFocusEffect} from '@react-navigation/native';

const HomeScreen = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [viewsData, setViewsData] = useState([]);

  useEffect(() => {
    // checkAdminStatus();
    fetchViewsData();
  }, [isAdmin]);

  useFocusEffect(() => {
    if (Platform.OS == 'android') {
      StatusBar.setBackgroundColor('#ffffff');
    }
    StatusBar.setBarStyle('dark-content');
    fetchViewsData();
  });

  const checkAdminStatus = async () => {
    const phoneNumber = await AsyncStorage.getItem('logined'); // Get the logged in user's phone number
    try {
      const response = await fetch(`${API_BASE_URL}/is_admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({mobile: phoneNumber}),
      });
      const data = await response.json();
      console.log('Admin status:', data);
      setIsAdmin(data.is_admin); // Set the isAdmin state based on the response
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
  };

  const fetchViewsData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/get_main_info`);
      const data = await response.json();
      // Add 'locked' property to each lesson
      let purchased1 = (await AsyncStorage.getItem('purchased')) === 'true';
      const updatedData = data.map(view => ({
        ...view,
        lessons: view.lessons.map((lesson, index) => ({
          ...lesson,
          locked: purchased1 || isAdmin ? false : index >= 2, // Set locked to true for lessons with index >= 2
        })),
      }));
      setViewsData(updatedData);
    } catch (error) {
      console.error('Fetch Error:', error);
    }
  };

  return (
    <SafeAreaView>
      <ScrollView style={styles.container}>
        <Header />
        <PurchaseComponent />
        {/* <CurrentLevel /> */}
        <AllLessons data={viewsData} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    width: Dimensions.get('window').width,
    minHeight: Dimensions.get('window').height,
  },
  
});

export default HomeScreen;
