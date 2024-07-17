import React, { useEffect } from "react";
import { Text, StyleSheet, View, TouchableOpacity, StatusBar, Platform } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

const LessonFeedback = ({ navigation, route }) => {
  // isCorrect = true;
  const isCorrect = route.params?.isCorrect;
  const feedbackText = isCorrect ? "THAT'S RIGHT!" : "UH-OH!";
  const moveText = isCorrect ? "Let's move to the next lesson" : "Let's try again";
  const nextButtonText = isCorrect ? "NEXT LESSON" : "TRY LESSON AGAIN";
  const practiceButtonText = isCorrect ? "Practice again" : "Replay Lesson";
  const backgroundColor = isCorrect ? "#76aea5" : "#e27364";

  useFocusEffect(() => {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(backgroundColor);
    }
    StatusBar.setBarStyle('light-content');
  });

  const handleNextLessonPress = () => {
    console.log("Next Lesson button pressed");
    // If the answer is correct, navigate to the next lesson
    if (isCorrect) {
      const lessons = route.params?.lessons;
      const index = route.params?.index;
      if (index < lessons.length - 1) {
        navigation.replace("Learn Screen", { index: index + 1, lessons: lessons });
      } else {
        // Handle case when all lessons are completed
        console.log("All lessons completed");
      }
    }
  };

  const handleTryLessonAgainPress = () => {
    console.log("Try Lesson again button pressed");
    // Navigate back to the current lesson screen
    navigation.replace("Learn Screen", { index: route.params?.index, lessons: route.params?.lessons });
  };

  const handlePracticeAgainPress = () => {
    console.log("Practice again button pressed");
    // Replay the current lesson
    navigation.replace("Learn Screen", { index: route.params?.index, lessons: route.params?.lessons });
  };

  return (
    <View style={[styles.lessonFeedback, { backgroundColor }]}>
      <Text style={styles.feedback}>{feedbackText}</Text>
      <Text style={styles.moveText}>{moveText}</Text>

      {/* Practice Again Button */}
      <TouchableOpacity style={styles.practiceBtn} onPress={handlePracticeAgainPress}>
        <Text style={styles.practiceBtnText}>{practiceButtonText}</Text>
      </TouchableOpacity>

      {/* Next Lesson / Try Lesson again Button */}
      <TouchableOpacity style={styles.nextLessonBtn} onPress={isCorrect ? handleNextLessonPress : handleTryLessonAgainPress}>
        <Text style={styles.btnText}>{nextButtonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  feedback: {
    top: 227,
    fontSize: 48,
    color: "#fff",
    textAlign: "left",
    left: 50,
    position: "absolute",
  },
  moveText: {
    top: 304,
    fontSize: 24,
    color: "#1e1e1e",
    fontWeight: "300",
    textAlign: "left",
    left: 50,
    position: "absolute",
  },
  practiceBtn: {
    marginTop: 20,
    alignItems: "center",
    position: "absolute",
    bottom: 200,
    // left: "30%",
  },
  practiceBtnText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "300",
  },
  nextLessonBtn: {
    marginTop: 50,
    backgroundColor: "#1e1e1e",
    width: "80%",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 100,
    // left: "10%",
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    // fontWeight: "bold",
  },
  lessonFeedback: {
    flex: 1,
    width: "100%",
    height: 896,
    overflow: "hidden",
    alignItems: "center",
  },
});

export default LessonFeedback;
