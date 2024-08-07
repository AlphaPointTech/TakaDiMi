
import React, { createContext, useState, useContext } from 'react';

const AllLessonsContext = createContext();

export const AllLessonsProvider = ({ children }) => {
    
    const [allLessons,setAllLessons]=useState(null)
    const [startCompleted,setStartCompleted]=useState(false)
    const [completedUpto,setCompletedUpto]=useState("");
    const [singleArray,setSingleArray]=useState(null)

    const updateLessons=(data)=>{
        setAllLessons(()=>data)
    }
   
    const updateSingleArray=(data)=>{
      setSingleArray(data)
    }
    const getLevelData=(level)=>{
        return allLessons.find(item => item.view_number === level);
    }
    
    return (
      <AllLessonsContext.Provider value={{ allLessons, updateLessons,startCompleted,setStartCompleted,completedUpto,setCompletedUpto,singleArray,updateSingleArray }}>
        {children}
      </AllLessonsContext.Provider>
    );
  };

  // Custom hook to use the AuthContext
export const useAllLessons = () => {
    return useContext(AllLessonsContext);
  };