import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import COLORS from '../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';


const LessonComponent = ({data,type}) => {
    const navigation=useNavigation()
    const [progress,setProgress]=useState(40)
    useEffect(()=>{
        console.log(data.lessons[0])
    },[])

    const handleClick=()=>{
        navigation.navigate("Level",{data:data,type})
    }

    return (
    <View style={styles.main}>
        <View style={styles.container}>
                <Text style={styles.levelNumber}>{data?.view_number}</Text>    
            <TouchableOpacity style={styles.circle} onPress={handleClick}>
                <Image source={require("../assets/icons/play-icon.png")} style={{width:20,height:20,resizeMode:'contain'}} />
            </TouchableOpacity>
            <Text style={styles.text} >Single Syllable</Text>
            <AnimatedCircularProgress
                size={60}
                width={7}
                fill={progress}
                tintColor={COLORS.secondary}
                backgroundColor="#00e0ff" 
            >{
                (fill)=>(
                    <Text style={styles.progressText} >{progress} %</Text>
                )
            }
            </AnimatedCircularProgress>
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
        marginVertical:5,
    },
    container:{
        width:'90%',
        minHeight:100,
        backgroundColor:"#26355D",
        position:'relative',
        borderRadius:30,
        padding:25,
        overflow:'hidden',
        flex:1,
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
    },
    image:{
        position:'absolute',
        top:10,
        right:0,
        width:150,
        height:120,
    },
    circle:{
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        width:50,
        height:50,
        borderRadius:100,
        backgroundColor:"#3ABEF9",
    },
    levelNumber:{
        fontSize:20,
        color:COLORS.grey,
        fontWeight:'bold'
    },
    levelName:{
        fontSize:30,
        color:COLORS.black,
        fontWeight:'bold',
    },
    lockedBox:{
        position:'absolute',
        width:'100%',
        height:'100%',
        backgroundColor:'white',
        opacity:0.7,
        marginLeft:10,
        borderRadius:10,
        display:'flex',
        alignItems:'center',
        justifyContent:'center'
    },
    lock:{
        width:40,
        height:40,
        resizeMode:'contain'
    },
    text:{
        fontSize:20,
        color:COLORS.white,
        fontWeight:'bold',
    },
    progressText:{
        color:COLORS.secondary,
        fontSize:14
    }
})  


export default LessonComponent;
