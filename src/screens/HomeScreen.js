import React,{useState,useEffect} from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header'
import AsyncStorage from '@react-native-async-storage/async-storage';;
import { API_BASE_URL } from '../config';
import LevelComponents from '../components/LevelComponents';
import LoadingScreen from './LoadingScreen';
import { useAllLessons } from '../Context/AllLessonsContext';

const HomeScreen = () => {

    const [viewsData, setViewsData] = useState(null);  // State to store the views data
    const [isAdmin, setIsAdmin] = useState(false); // State to store if user is admin
    const {allLessons,updateLessons,startCompleted,setStartCompleted,completedUpto,setCompletedUpto,updateSingleArray,singleArray}=useAllLessons();
    const [data,setData]=useState(null)
    const [isOpen, setIsOpen] = useState(null);
    const [loading,setLoading]=useState(true)
    const [progressArray,setProgressArray]=useState([])

    useEffect(() => {
        checkAdminStatus(); // Check if the user is admin
        fetchViewsData();  // Fetch the views data when the screen is loaded
    }, [isAdmin]);  // Fetch the views data when the user status changes

    useEffect(()=>{
      // console.log(singleArray)
      if(data && singleArray && completedUpto){
        const idx=singleArray.findIndex((item)=>item.id==completedUpto)
        const lessonStates=data.map((view,level)=>({
          ...view,
          lessons:view.lessons.map((lesson,index)=>({
            ...lesson,
            success:(singleArray.findIndex((item)=>item.id==lesson.id)==0)?startCompleted:(singleArray.findIndex((item)=>item.id==lesson.id)<=idx),
            locked: lesson.locked==false?false:(singleArray.findIndex((item)=>item.id==lesson.id)>idx+1 && startCompleted)
          }))
        }))
        updateLessons(lessonStates)
      }
      else{
        updateLessons(data)
      }
    },[data,singleArray])

    useEffect(()=>{
      if(allLessons)
          setViewsData(allLessons)
    },[allLessons])
    
    useEffect(()=>{
        if(viewsData)
            setLoading(false)
    },[viewsData])
    
    const fetchViewsData = async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/get_main_info`);
          const data = await response.json();
          // Add 'locked' property to each lesson
          let purchased1 = await AsyncStorage.getItem('purchased') === 'true';
          const updatedData = data.map((view,level) => ({
            ...view,
            lessons: view.lessons.map((lesson, index) => ({
              ...lesson,
              locked: (isAdmin || (level==0 && (index==0 || index==1))) ? false : true, // Set locked to true for lessons with index >= 2
              auth: (purchased1 || isAdmin || level==0 || (level==1 && (index==0 || index ==1))) ? true : false ,
              success:false, // Set locked to true for lessons with index >= 2
              type:level==0?"without":"with",
              index:level
            }))
          }));
          const singleArray=updatedData.map(item => item.lessons).flat();
          setProgressArray(new Array(data.length).fill(0));
          updateSingleArray(singleArray)
          setData(updatedData)
        } catch (error) {
          console.error("Fetch Error:", error);
        }
      }
    
      // Function to check if the user is admin
      const checkAdminStatus = async () => {
        const phoneNumber = await AsyncStorage.getItem('logined');  // Get the logged in user's phone number
        try {
          const response = await fetch(`${API_BASE_URL}/is_admin`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ mobile: phoneNumber })
          });
          const data = await response.json();
          console.log("Admin status:", data);
          setIsAdmin(data.is_admin);  // Set the isAdmin state based on the response
        } catch (error) {
          console.error("Error checking admin status:", error);
        }
      };
    useEffect(()=>{
      if(allLessons){
        console.log("PROGRESS UPDATE")
        let temp=progressArray;
        allLessons.map((level,index)=>{
          const successCount = level.lessons.filter(obj => obj.success).length;
          const totalLength=level.lessons.length;
          temp[index]=Math.floor(successCount*100/totalLength);
        })
        setProgressArray(temp)
      }
    },[allLessons])
    return (
        
        loading?<LoadingScreen/>:
            <View style={styles.container}>
                <View style={styles.header}>
                    <Header/>
                </View>
                <ScrollView>
                    {
                        viewsData && viewsData.map((data,index)=>(
                            <LevelComponents data={data} key={index} index={index} progress={progressArray[index]}/>
                        ))
                    }
                </ScrollView>
            
            </View>
        
    );
}

const styles=StyleSheet.create({
    container:{ 
        flex:1,
        backgroundColor: 'white',
        position:'relative'
    },
    header:{
        height:100,
    },


})

export default HomeScreen;
