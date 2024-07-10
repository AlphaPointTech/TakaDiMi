import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import COLORS from '../constants/colors';

const CurrentLevel = () => {
    
    const data={
        level:1,
        levelName:"Single Syllable",
        subLevel:39,
        subLevelName:"Tha"
    }
  
    return (
    <View style={styles.main}>
        <Text style={styles.heading}>Continue Lesson</Text>
        <View style={styles.container}>
            <Image source={require("../assets/images/instruments.png")} style={styles.image} />
            <Text style={styles.text1}>Level {data.level}</Text>
            <Text style={styles.text1}>{data.levelName}</Text>
            <Text style={styles.text2}>Sub-Level {data.subLevel}</Text>
            <Text style={styles.text2}>{data.subLevelName}</Text>
        </View>
    </View>
  );
}

const styles=StyleSheet.create({
    main:{
        width:'100%',
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        marginVertical:10,
    },
    container:{
        width:'90%',
        minHeight:100,
        backgroundColor:"#604CC3",
        position:'relative',
        borderRadius:20,
        padding:10,
        paddingLeft:30,
    },
    image:{
        position:'absolute',
        right:0,
        bottom:-10,
        width:150,
        height:120,
    },
    heading:{
        color:COLORS.black,
        width:'100%',
        paddingLeft:40,
        fontSize:15,
        fontWeight:'bold'
    },
    text1:{
        fontSize:20,
        fontWeight:'bold',
        color:COLORS.white,
    },
    text2:{
        fontSize:16,
        fontWeight:'bold',
        color:COLORS.white
    }
})

export default CurrentLevel;
