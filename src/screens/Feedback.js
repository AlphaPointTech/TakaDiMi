import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text,Button,StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native'
import Sound from 'react-native-sound';
import { useFocusEffect } from '@react-navigation/native';
import { useAllLessons } from '../Context/AllLessonsContext';
const Feedback = ({route,navigation}) => {
    const {isCorrect,type,id}=route?.params;
    const animation = useRef(null);
    const [sound,setSound]=useState(null);
    const {allLessons,updateLessons,singleArray,startCompleted,setStartCompleted,completedUpto,setCompletedUpto} =useAllLessons()
    useEffect(()=>{ 
        if(isCorrect){
            const idx=singleArray.findIndex((item)=>item.id==id);
            let completedIdx=singleArray.findIndex((item)=>item.id==completedUpto)
            console.log(completedIdx)
            if(idx==0){
                setStartCompleted(true)
            }
            completedIdx=Math.max(completedIdx,idx);
            console.log(completedIdx,"LESSON",singleArray[completedIdx])
            setCompletedUpto(singleArray[completedIdx].id)
            const lessonStates=allLessons.map((view,level)=>({
                ...view,
                lessons:view.lessons.map((lesson,index)=>({
                  ...lesson,
                  locked: lesson.locked==false?false:((singleArray.findIndex((item)=>item.id==lesson.id)<=(completedIdx+1) && (idx==0 ||  startCompleted))?false:true),
                  success:lesson.success || singleArray.findIndex((item)=>item.id==lesson.id)==idx
                }))
              }))
            updateLessons(lessonStates)
        }
        else{
            
        }
    },[isCorrect])
    useEffect(()=>{
        try {
            const s=new Sound(isCorrect?require("../assets/audio/correct.mp3"):require("../assets/audio/wrong.mp3"),(error)=>{
                if(error){
                    return
                }
                setSound(s)
            })
        } catch (error) {
            
        }
    },[])

    useEffect(() => {
        // Start the animation on component mount
        if(sound){
            animation.current.play();
            sound.play()
        }
    }, [sound]);
    
    useFocusEffect(
        useCallback(()=>{
            return ()=>{
                if(sound){
                    sound.stop();
                    sound.release();
                }
            }
        },[])
    );

    const handleNextLesson=()=>{
        const idx=singleArray.findIndex((item)=>item.id==id);
        if(idx+1<singleArray.length){
            const courseWithLesson = allLessons.find(course =>
                course.lessons.some(lesson => lesson.id === singleArray[idx+1].id)
            );
            const lesson = courseWithLesson?.lessons.find(lesson => lesson.id === singleArray[idx+1].id);
            if(lesson.locked){
                navigation.goBack();
            }
            else{
                if(singleArray[idx+1].type=="with"){
                    navigation.replace("Lesson with Metronome",{id:lesson.id,play:true,index:lesson.index})
                }
                else{
                    navigation.replace("Learn Screen",{id:singleArray[idx+1].id,play:true})
                }
            }
        }
    }
    const handleTryAgain=()=>{
        const idx=singleArray.findIndex((item)=>item.id==id);
        if(singleArray[idx].type=="with"){
            navigation.replace("Lesson with Metronome",{id:singleArray[idx].id,play:false,index:singleArray[idx].index})
        }
        else{
            navigation.replace("Learn Screen",{id:singleArray[idx].id,play:false})
        }
    }
    
    const handleReplay=()=>{
        const idx=singleArray.findIndex((item)=>item.id==id);
        if(singleArray[idx].type=="with"){
            navigation.replace("Lesson with Metronome",{id:singleArray[idx].id,play:true,index:singleArray[idx].index})
        }
        else{
            navigation.replace("Learn Screen",{id:singleArray[idx].id,play:true})
        }
    }

    return (
        <View style={styles.container}>
            {
                isCorrect && <LottieView
                ref={animation}
                source={require('../assets/correct-celeb.json')}
                autoPlay={true} // Set to true if you want it to auto play
                loop={true} // Set to true if you want it to loop
                style={styles.animation}
                resizeMode='cover'
                />
            }
            {
                !isCorrect &&  <LottieView
                ref={animation}
                source={require('../assets/wrong-celeb.json')}
                autoPlay={true} // Set to true if you want it to auto play
                loop={true} // Set to true if you want it to loop
                style={styles.animation}
                resizeMode='cover'
                />
            }

            <View style={styles.buttonContainers}>
                {
                    isCorrect && <>
                        <TouchableOpacity style={styles.button} onPress={handleTryAgain}>
                            <Text style={styles.text}>Practice Again</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={handleNextLesson}>
                            <Text style={styles.text}>Next</Text>
                        </TouchableOpacity>
                    </>
                }
                {
                    !isCorrect && <>
                        <TouchableOpacity style={styles.button} onPress={handleReplay}>
                            <Text style={styles.text}>Replay</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={handleTryAgain}>
                            <Text style={styles.text}>Try Again</Text>
                        </TouchableOpacity>
                    </>
                }
            </View>
            
            
            
      </View>
  );
}
const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
    container: {
        flex:1,
        width:'100%',
        height:'100%',
        position:'relative'
    },
    animation: {
        width: width,
        height: height,
        position:'absolute'
        
      },
      buttonContainers:{
        width:width,
        display:'flex',
        flexDirection:'row',
        position:'absolute',
        bottom:20,
        gap:10,
        padding:20
      },
      button:{
        backgroundColor:'#9f7e69',
        flex:1,
        height:50,
        alignItems:'center',
        justifyContent:'center',
        borderRadius:10
      },
      text:{
        fontSize:20,
        color:'white'
      }
  });
  

export default Feedback;
