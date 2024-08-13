import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet,TouchableOpacity,Image, Alert } from 'react-native';
import { getLessonType } from '../utils/fetchLesson';
import { checkPermissions } from '../utils/recordingPermission';

const LessonComponent = ({data}) => {
    const navigation=useNavigation()
    const [recPermission,setRecPermission]=useState(false);
    
    useEffect(()=>{
        if(recPermission){
            try {
                getLessonType(data.id).then((type)=>{
                    type=="without"?navigation.navigate("Learn Screen",{id:data.id,play:true,save:true}):navigation.navigate("Lesson with Metronome",{id:data.id,play:true,index:data.index,save:true})
                })
            } catch (error) {
                console.log("ERROR IN OPENING LESSON")
            }
        }
    },[recPermission])
    
    const openLesson=()=>{
        checkPermissions().then(status=>setRecPermission(status));
    }

    const showAlert=()=>{
        if(data.auth){
            Alert.alert(
                'Not Available', // Title of the alert
                'Please complete previous level', // Message of the alert
            )
        }
        else{
            navigation.navigate("Purchase")
        }
    }

    return (
    <View style={styles.container}>
        <View>
            <Text style={styles.levelHeading}>{data.Title}</Text>
        </View>
        <View>
        {/* <Text style={styles.levelNumber}>{index + 1}</Text>     */}
            {
                !data.locked &&
                <TouchableOpacity style={styles.circle} onPress={openLesson}>
                    <Image source={require("../assets/icons/play-icon.png")} style={{width:20,height:20,resizeMode:'contain'}} />
                </TouchableOpacity>
            }
            {
                data.locked &&
                <TouchableOpacity style={styles.locked} onPress={showAlert}>
                    <Image source={require("../assets/icons/locked.png")} style={{width:20,height:20,resizeMode:'contain'}} />
                </TouchableOpacity>
            }
        </View>
        <View style={styles.status}>
           {
               data.success==1 && <Image source={require("../assets/icons/complete-icon.png")} style={{width:20,height:20,resizeMode:'contain'}}/>
           } 
        </View>
    </View>
  );
}

const styles=StyleSheet.create({
    container:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        marginBottom:10,
        padding:20,
        paddingHorizontal:40,
        backgroundColor:'#fefae0',
        marginHorizontal:20,
        borderRadius:10,
        opacity:0.9,
        position:'relative'
    },
    levelHeading:{
        color:'black',
        fontSize:15,
        fontWeight:'bold',
    },
    circle:{
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        width:35,
        height:35,
        borderRadius:100,
        backgroundColor:"#3ABEF9",
    },
    status:{
        position:'absolute',
        right:3
    }
})

export default LessonComponent;
