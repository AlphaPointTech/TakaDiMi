import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, SafeAreaView, StatusBar } from 'react-native';
import { Button, Layout } from '@ui-kitten/components';
import Sound from 'react-native-sound';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRecord } from '../Context/RecordContext';
import { useFocusEffect } from '@react-navigation/native';
import { API_BASE_URL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LessonWithoutMetronome = ({ navigation, route }) => {

  const [index, setIndex] = useState(route.params?.index);
  const lessons = route.params?.lessons;
  const lessonId = lessons[index].id;

  useEffect(() => {
    if (lessons[index].locked) {
      navigation.replace("Purchase");
    }
  }, [lessons, index, navigation]);

  // useFocusEffect(() => {
  //   if (Platform.OS === 'android') {
  //     StatusBar.setBackgroundColor('#ffffff');
  //   }
  //   StatusBar.setBarStyle('dark-content');
  // });

  // const lessonTitle = route.params?.LessonTitle;
  // const lessonSubTitle = route.params?.LessonSubTitle;
  const [syllable, setSyllable] = useState({});
  // console.log("okokok", lessons[index]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isListenAgainDisabled, setListenAgainDisabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Loading state

  let sound1 = null;
  const { initAudioRecord, startRecord, handleStopRecording, audioFile, loaded, setLoaded, recording, hasRecorded, setRecording, setAudioFile, setHasRecorded, setRecordDefault } = useRecord();
  // const [paused, setPaused] = useState(true);
  const [recSound, setRecSound] = useState();
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  useState(() => {
    const fetchLessonInfo = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/get_standard_id`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id: lessonId }),
        });
        const data = await response.json();
        console.log('Lesson Info:', data);
        setSyllable(data.data);
        // Handle the lesson information as needed
      } catch (error) {
        console.error('Lesson Fetch Error:', error);
      } finally {
        setIsLoading(false); // End loading
      }
    }

    fetchLessonInfo();
  }, [])

  useEffect(() => {
    // Reset state when the component is mounted
    setRecordDefault();
    // setPaused(true);
    // setRecSound(null);

    playSyllableAudio(syllable);  // Play the syllable sound when the component is mounted
    initAudioRecord();
    if (syllable) {
      setFeedbackModalVisible(false);  // Hide the feedback modal when a new syllable screen is loaded
    }
    return () => {
      // Clean up when the component is unmounted
      if (sound1) {
        sound1.stop();
        sound1.release();
      }
    };
  }, [syllable]);

  useEffect(() => {
    if (audioFile) {
      console.log("uploading.....");
      handleUpload();
    }
  }, [audioFile])

  // Use useFocusEffect to handle focus changes
  useFocusEffect(
    React.useCallback(() => {
      // Stop the sound when the component loses focus
      if (isPlaying && sound1) {
        sound1.stop();
        setIsPlaying(false);
      }
    }, [isPlaying, sound1])
  );

  const playSyllableAudio = async (syllable) => {
    setIsPlaying(true);
    setListenAgainDisabled(true);

    // console.log('Playing audio for syllable:', syllable);
    // console.log('Attempting to load audio file:', syllable.audioFileURL);
    const sound = new Sound(syllable.audioFileURL, '', (error) => {
      if (error) {
        console.log('Failed to load the sound', error);
        return;
      }
      sound.play((success) => {
        if (success) {
          console.log('Successfully finished playing');
          setIsPlaying(false);
          setListenAgainDisabled(false);
        } else {
          console.log('Playback failed due to audio decoding errors');
        }
      });
    });
    // Update the sound instance
    if (sound1) {
      sound1.stop();
      sound1.release();
    }
    sound1 = sound;
  };

  const handleListenAgain = () => {
    // Play the syllable sound again when the "Listen Again" button is pressed
    playSyllableAudio(syllable);
  };

  const startRecording = () => {
    // Start recording for the selected syllable
    console.log(`Recording for ${syllable}`);
    startRecord();
    // setTimeout(handleStopRecording(), 5000);
  };

  const stopRecording = () => {
    // Stop recording for the selected syllable
    handleStopRecording();
    // handleUpload();
  };

  const load = () => {
    return new Promise((resolve, reject) => {
      if (!audioFile) {
        return reject('file path is empty');
      }

      sound1 = new Sound(audioFile, '', error => {
        if (error) {
          console.log('failed to load the file', error);
          return reject(error);
        }
        setLoaded(true);
        setRecSound(sound1);
        return resolve();
      });
    });
  };

  const handleTogglePlayback = async () => {
    // Play the recorded audio when the "Play" button is pressed
    console.log("Play");
    if (!loaded) {
      try {
        await load();
      } catch (error) {
        console.log(error);
      }
    }

    setPaused(false);
    Sound.setCategory('Playback');

    sound1.play(success => {
      if (success) {
        console.log('Successfully finished playing');
      } else {
        console.log('Playback failed due to audio decoding errors');
      }
      setLoaded(false);
      setPaused(true);
    });
  };

  const pause = () => {
    // Pause the recorded audio when the "Pause" button is pressed
    console.log("Pause");
    recSound.pause();
    setLoaded(false);
    setPaused(true);
  };

  const handleUpload = async () => {
    setIsLoading(true); // Start loading
    console.log("upload");
    const phoneNumber = await AsyncStorage.getItem('logined');
    let bodyContent = new FormData();
    // bodyContent.append("syllable", syllable.Title);
    // bodyContent.append("gender", 'F');
    // bodyContent.append("age", 20);
    bodyContent.append('audioFile', {
      uri: 'file://' + audioFile,
      type: 'audio/wave',
      name: `${syllable.Title}_userRecording.wav`,
    });
    bodyContent.append("mobile", phoneNumber);
    bodyContent.append("syllable", syllable.Title);
    try {
      const res = await fetch(
        `${API_BASE_URL}/single_syllable_predict`,
        {
          method: 'POST',
          body: bodyContent,
        },
      );

      const resData = await res.json();
      syllable.Title = syllable.Title.replace(/\s+/g, '');
      console.log("syllable.Title:", syllable.Title)
      console.log(resData);
      // After upload, navigate to FeedbackScreen with necessary information
      navigation.replace("FeedbackScreen", {
        isCorrect: resData.syllable === syllable.Title.toUpperCase(),
        index: index,
        lessons: lessons
      });
    } catch (err) {
      console.log(err.message);
    } finally {
      setIsLoading(false); // End loading
    }
    setRecordDefault();
    // setFeedbackModalVisible(true);
  };

  // Function to close the feedback modal
  const handleFeedbackModalClose = () => {
    setFeedbackModalVisible(false);
    // If recording is successful, reset state and navigate to the next syllable lesson
    if (feedbackSuccess) {
      setLoaded(false);
      setRecording(false);
      setAudioFile('');
      setHasRecorded(false);
      // navigateToNextSyllable();
    }
  };

  // Function to navigate to the next syllable lesson
  const navigateToNextSyllable = () => {
    // Reset state for the next syllable
    setLoaded(false);
    setRecording(false);
    setAudioFile('');
    setHasRecorded(false);
    setFeedbackSuccess(false);
    setIndex(index + 1);
    setSyllable(lessons[index + 1]);
  };

  return (
    <Layout style={styles.container}>
      <SafeAreaView style={{ flex: 1 }} >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          {/* <Text style={styles.heading}>{lessonTitle}: {lessonSubTitle}</Text> */}
        </View>

        <View style={styles.centerContainer}>
          <Text style={styles.syllableText}>{syllable.Title}</Text>
          <Button
            style={styles.listenAgainButton}
            onPress={handleListenAgain}
            disabled={isListenAgainDisabled}
          >
            Listen Again
          </Button>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            style={styles.recordButton}
            onPress={recording ? stopRecording : startRecording}
            disabled={isListenAgainDisabled || isLoading}
          >
            {recording ? 'Stop' : hasRecorded ? 'Fetching results...' : 'TRY'}
          </Button>
          {/* {hasRecorded ? (
          <View style={styles.playbackContainer}>
            {paused ? (
              <Button style={styles.playButton} onPress={handleTogglePlayback} disabled={!audioFile}>
                Play
              </Button>
            ) : (
              <Button style={styles.pauseButton} onPress={pause} disabled={!audioFile}>
                Pause
              </Button>
            )}
            <Button style={styles.uploadButton} onPress={handleUpload} disabled={!audioFile}>
              Upload
            </Button>
          </View>
        ) : index != (lessons.length - 1) && (<Button
          style={styles.nextButton}
          onPress={navigateToNextSyllable}
          disabled={!feedbackSuccess}
        >
          Next
        </Button>)
        } */}

        </View>

        {/* <Modal
          animationType="slide"
          transparent={true}
          visible={feedbackModalVisible}
          onRequestClose={handleFeedbackModalClose}
        >
          <View style={styles.feedbackModalContainer}>
            <View style={styles.feedbackModalContent}>
              <Text style={feedbackSuccess ? styles.successText : styles.errorText}>
                {feedbackMessage}
              </Text>
              {!feedbackSuccess && (
                <Button onPress={handleFeedbackModalClose} style={styles.feedbackModalButton}>
                  Close
                </Button>
              )}
              {feedbackSuccess && (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
                  <Button onPress={handleFeedbackModalClose} style={[styles.feedbackModalButton, { flex: 1 }]}>
                    Close
                  </Button>
                  {index != (lessons.length - 1) && <Button onPress={navigateToNextSyllable} style={[styles.feedbackModalButton, { flex: 1 }]}>
                    Next
                  </Button>}
                </View>
              )}
            </View>
          </View>
        </Modal> */}

      </SafeAreaView>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  heading: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  syllableText: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#000',
  },
  listenAgainButton: {
    backgroundColor: '#000',
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: 12,
    color: '#fff',
    borderColor: '#000',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    margin: 16,
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    margin: 16,
  },
  recordButton: {
    marginBottom: 16,
    borderRadius: 12,
    fontWeight: 'bold',
    backgroundColor: '#000',
    color: '#fff',
    paddingVertical: 20,
    borderColor: '#000',
  },
  nextButton: {
    marginBottom: 16,
    borderRadius: 12,
    fontWeight: 'bold',
  },
  playbackContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  playButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 12,
    fontWeight: 'bold',
  },
  pauseButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 12,
    fontWeight: 'bold',
    // backgroundColor: '#FF5733',
  },
  uploadButton: {
    flex: 1,
    borderRadius: 12,
    fontWeight: 'bold',
    // backgroundColor: '#4CAF50',
  },
  feedbackModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  feedbackModalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  successText: {
    color: 'green',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    marginBottom: 20,
    textAlign: 'center',
  },
  feedbackModalButton: {
    borderRadius: 12,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
});

export default LessonWithoutMetronome;