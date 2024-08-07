import React,{useEffect, useRef, useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity,UIManager, Animated, Image, ScrollView,Platform,LayoutAnimation } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import LessonComponent from './LessonComponent';
import { useAllLessons } from '../Context/AllLessonsContext';
import { useFocusEffect } from '@react-navigation/native';


const LevelComponents = ({data,progress}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownHeight = useRef(new Animated.Value(0)).current;
    const {allLessons}=useAllLessons()

    useEffect(()=>{
        // getProgress()
    },[allLessons])
    const toggleDropdown = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); // Smooth animation
        if (isOpen) {
          Animated.timing(dropdownHeight, {
            toValue: 0,
            duration: 300,
            useNativeDriver: false,
          }).start(() => setIsOpen(false));
        } else {
          setIsOpen(true);
          Animated.timing(dropdownHeight, {
            duration: 300,
            useNativeDriver: false,
          }).start();
        }
      };    

    return (
        <>
            <View style={styles.container}>
                <View>
                    <Text style={styles.levelHeading}>Level {data.view_number}</Text>
                </View>

                <AnimatedCircularProgress
                    size={50}
                    width={6}
                    fill={progress}
                    tintColor='black'
                    backgroundColor="#fefae0" 
                >{
                    (fill)=>(
                        <Text style={styles.progressText} >{progress} %</Text>
                    )
                }
                </AnimatedCircularProgress>
                <TouchableOpacity style={styles.drop} onPress={toggleDropdown}>
                    {
                        !isOpen &&<Image source={require("../assets/icons/drop-down-icon.png")} style={styles.image}/>
                    }
                    {
                        isOpen &&<Image source={require("../assets/icons/drop-up-icon.png")} style={styles.image}/>
                    }
                        
                </TouchableOpacity>
            </View>
            {isOpen && (
                <Animated.View style={[styles.dropdown]}>
                    {
                        data.lessons.map((item,index)=>(
                            <LessonComponent data={item} key={index} index={index} />
                        ))
                    }
                </Animated.View>
            )}
        </>
    );
}

const styles=StyleSheet.create({
    container:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        marginBottom:30,
        padding:20,
        paddingHorizontal:40,
        backgroundColor:'#e7c8a0',
        marginHorizontal:20,
        borderRadius:10,
        opacity:0.9,
        position:'relative'
    },
    text:{
        color:'black'
    },
    hiddenContent: {
        position: 'absolute',
        opacity: 0,
    },

    levelHeading:{
        color:'black',
        fontSize:20,
        fontWeight:'bold'
    },
    progressText:{
        color:'black',
        fontSize:14
    },
    drop:{
        position:'absolute',
        bottom:10,
        left:'60%',
    },
    image:{
        height:20,
        width:20
    },
    dropdown: {
        backgroundColor: 'white',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#ccc',
        marginTop: 10,
    },
})

export default LevelComponents;
