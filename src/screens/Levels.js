import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import CurrentLesson from '../components/CurrentLesson';
import LevelComponent from '../components/LevelComponent';

const Levels = ({route}) => {
    const lessons=route.params.data?.lessons
    const type=route.params.type
    return (
        <ScrollView style={styles.main}>
            <Header/>
            <CurrentLesson/>
            {
                lessons.map((level,index)=>(
                    <LevelComponent key={index} item={level} index={index} type={type} lessons={lessons} />
                ))
            }
        </ScrollView>
    );
}

const styles=StyleSheet.create({
    
})

export default Levels;
