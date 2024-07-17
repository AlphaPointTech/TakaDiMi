import React, { useState } from 'react';
import { View, Text, StyleSheet,TouchableOpacity,Image } from 'react-native';
import COLORS from '../constants/colors';
import { useNavigation } from '@react-navigation/native';

const LevelComponent = ({item,index,type,lessons}) => {

    const navigation=useNavigation()
    const [done,setDone]=useState(false)
    const openLesson=()=>{
        type=="without"?navigation.navigate("Lesson Without Metronome",{lessons,index}):navigation.navigate("Lesson With Metronome",{lessons,index})
    }

    const showAlert=()=>{

    }
    return (
    <View style={styles.main}>
        <View style={styles.container}>
            <Text style={styles.levelNumber}>{index + 1}</Text>    
            {
                !item.locked &&
                <TouchableOpacity style={styles.circle} onPress={openLesson}>
                    <Image source={require("../assets/icons/play-icon.png")} style={{width:20,height:20,resizeMode:'contain'}} />
                </TouchableOpacity>
            }
            {
                item.locked &&
                <TouchableOpacity style={styles.locked} onPress={showAlert}>
                    <Image source={require("../assets/icons/locked.png")} style={{width:20,height:20,resizeMode:'contain'}} />
                </TouchableOpacity>
            }
            <Text style={styles.text} numberOfLines={1} >{item.Title}</Text>
            { done && <Image source={require("../assets/icons/complete-icon.png")} style={styles.image} />}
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
        minHeight:70,
        backgroundColor:"#26355D",
        position:'relative',
        borderRadius:30,
        padding:15,
        overflow:'hidden',
        flex:1,
        gap:10,
        flexDirection:'row',
        justifyContent:'start',
        alignItems:'center',
        paddingLeft:25
    },
    image:{
        position:'absolute',
        // top:10,
        right:30,
        width:40,
        height:40,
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
    locked:{
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        width:35,
        height:35,
        borderRadius:100,
        backgroundColor:COLORS.primary,
    },
    lock:{
        width:40,
        height:40,
        resizeMode:'contain'
    },
    text:{
        fontSize:16,
        color:COLORS.white,
        fontWeight:'bold',
        overflow:'hidden',
        marginLeft:5
    }
})  


export default LevelComponent;
