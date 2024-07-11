import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import CurrentLevel from '../components/CurrentLevel';
import LevelComponent from '../components/LevelComponent';

const Lessons = ({route}) => {
    const lessons=route.params.data?.lessons
    return (
        <ScrollView style={styles.main}>
            <Header/>
            <CurrentLevel/>
            {
                lessons.map((level,index)=>(
                    <LevelComponent key={index} item={level} index={index} />
                ))
            }
        </ScrollView>
    );
}

const styles=StyleSheet.create({
    
})

export default Lessons;
