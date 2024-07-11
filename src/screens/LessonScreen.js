import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, Dimensions } from 'react-native';
import COLORS from '../constants/colors';

const LessonScreen = ({route}) => {

    const [recordingStatus,setRecordingStatus]=useState(false)
    return (
    <SafeAreaView>
        <View style={styles.container}>
            <View style={styles.header}>
                <Text>Hii</Text>
            </View>
            <View  style={styles.display}>
                <Text>Hello</Text>
            </View>
            <View style={styles.options}>
                <TouchableOpacity style={styles.recordButton}>
                    <Text style={{fontSize:25, color:COLORS.white,fontWeight:'bold'}}>{!recordingStatus? "Start":"Cancel"}</Text>
                </TouchableOpacity> 
                <View  style={styles.replayButton}>
                    <TouchableOpacity>
                        <Image style={styles.replayImage} source={require("../assets/icons/replay-icon.png")}/>    
                    </TouchableOpacity>    
                </View>
            </View>
        </View>
    </SafeAreaView>
  );
}
const styles=StyleSheet.create({
    container:{
        height:'100%',
        backgroundColor:COLORS.primary,
    },
    header:{
        backgroundColor:COLORS.black,
        height:'10%'
    },
    display:{
        backfaceVisibility:COLORS.primary,
        height:'65%'
    },
    options:{
        flex:1,
        flexDirection:'column-reverse',
        width:'100%',
        alignItems:'center',
        height:'25%',
        paddingVertical:20,
        position:'relative',
        gap:20
    },
    recordButton:{
        width:'90%',
        height:'30%',
        backgroundColor:COLORS.secondary,
        borderRadius:15,
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
    },
    replayButton:{
        width:'90%',
        display:'flex',
        flexDirection:'row',
        justifyContent:'flex-end',
    },
    replayImage:{
        height:50,
        width:50,
    }
})

export default LessonScreen;

