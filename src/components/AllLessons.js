import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import LessonComponent from './LessonComponent';

const AllLessons = ({data}) => {
    return (
    <View style={styles.container}>
        <Text style={styles.heading}>All levels</Text>
        {data.map((level,index)=>(
            <LessonComponent key={index} data={level} type={index==0?"without":"with"}/>
        ))}
    </View>
);
}
const styles=StyleSheet.create({
    container:{
        width:'100%',
    },
    heading:{
        color:COLORS.black,
        width:'100%',
        fontSize:15,
        fontWeight:'bold',
        textAlign:'center'
    }
})

export default AllLessons;
