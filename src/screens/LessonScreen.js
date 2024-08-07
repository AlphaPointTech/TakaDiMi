import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Platform, Alert, TextInput, Dimensions } from 'react-native';
import { Card, Layout, Modal, Button } from '@ui-kitten/components';
import Icon from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_BASE_URL } from '../config';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';

const LessonScreen = ({ route }) => {
	const navigation = useNavigation();
	const idx=route.params?.index
	const screenWidth = Dimensions.get('window').width;
	// const lessonDescription = "Learn the basics of Konnakkol syllables in Lesson 1. Explore the fundamental rhythmic elements and build a strong foundation for advanced compositions.";
	// const syllables = ['Tha', 'Dhi', 'Thom', 'Nam', 'Ka', 'Ki', 'Ku', 'Ta', 'Gi', 'Na', 'Jha', 'Nu', 'Ri', 'Thaam', 'Mi', 'Tha Laangu', 'Dhin', 'Dhim'];
	const [lessons, setLessons] = useState([]);
	const [isModalVisible, setModalVisible] = useState(false);
	const [selectedLesson, setSelectedLesson] = useState(null);
	const lessonId = route.params?.lessonId;
	const viewId = route.params?.viewId;
	const [LessonTitle, setLessonTitle] = useState('');
	const [LessonSubTitle, setLessonSubTitle] = useState('');
	const [editModalVisible, setEditModalVisible] = useState(false);
	const [newTitle, setNewTitle] = useState('');

	useFocusEffect(() => {
		if (Platform.OS === 'android') {
			StatusBar.setBackgroundColor('#ffffff');
		}
		StatusBar.setBarStyle('dark-content');
	});

	// Fetch the lessons for the selected lessonId
	const fetchLessons = async () => {
		try {
			const response = await fetch(`${API_BASE_URL}/get_standard_lessons?id=${lessonId}`);
			const data = await response.json();
			console.log("data", data);
			setLessons(data);
		} catch (error) {
			console.error("Fetch Error:", error);
		}
	}

	// Fetch the lesson data for the selected lessonId
	const fetchLessonData = async () => {
		try {
			const response = await fetch(`${API_BASE_URL}/get_views`);
			const data = await response.json();
			// setViewsData(data);
			// console.log(lessonId, data);
			const filteredData = data.filter(item => item.lesson_id === lessonId);
			// console.log("----------------")
			// console.log(filteredData)
			setLessonTitle(filteredData[0].lesson_title);
			setLessonSubTitle(filteredData[0].lesson_subtitle);
			// console.log('Views Data:', data);
		} catch (error) {
			console.error("Fetch Error:", error);
		}
	}

	useEffect(() => {
		fetchLessons();
		fetchLessonData();
	}, []);

	const handleCardPress = (syllable, index) => {
		console.log(`Card for ${syllable.Title} pressed`);
		console.log("Sylable",syllable)
		if (idx==0) {
			// console.log("SENDING",index,lessons,LessonTitle,LessonSubTitle)
			navigation.navigate('Learn Screen', { index, lessons, id:syllable.id,play:true,LessonTitle, LessonSubTitle });
		}
		else {
			console.log('Lesson123:', lessons[index])
			navigation.navigate('Lesson with Metronome', { id: lessons[index].id, allLessons: lessons,play:true,index:idx, LessonTitle, LessonSubTitle })
			// navigation.navigate('LessonWM', { id: lessons[index].id, lesson: lessons[index], LessonTitle, LessonSubTitle })
		}
	};

	const handleMenuPress = (lesson) => {
		setSelectedLesson(lesson);
		setModalVisible(true);
	};

	const editLessonTitle = async () => {
		try {
			const response = await fetch(`${API_BASE_URL}/edit_lesson`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					id: selectedLesson.id,
					Title: newTitle,
				}),
			});
			const result = await response.json();
			console.log('Edit Lesson Response:', result);
			if (response.ok) {
				setEditModalVisible(false);
				fetchLessons(); // Refresh the lessons after editing
				Alert.alert('Success', 'Lesson title updated successfully');
			} else {
				Alert.alert('Error', 'Failed to update lesson title');
			}
		} catch (error) {
			console.error("Edit Lesson Title Error:", error);
			Alert.alert('Error', 'Failed to update lesson title');
		}
	};

	const handleDeleteLesson = async () => {
		console.log('Deleting lesson:', selectedLesson);
		try {
			const response = await fetch(`${API_BASE_URL}/delete_lesson`, {
				method: 'DELETE',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ id: selectedLesson.id }),
			});

			if (response.ok) {
				setLessons(lessons.filter(lesson => lesson.id !== selectedLesson.id));
				setModalVisible(false);
				Alert.alert("Success", "Lesson deleted successfully");
			} else {
				Alert.alert("Error", "Failed to delete lesson");
			}
		} catch (error) {
			console.error("Delete Error:", error);
			Alert.alert("Error", "An error occurred while deleting the lesson");
		}
	};

	const handleAddLyrics = () => {
		setModalVisible(false);
		navigation.navigate('AddLyrics', { lessonId: selectedLesson.id, isStandard: true });
	};

	const renderSyllableCard = (syllable, index) => {
		const isLocked = index >= 2; // Lock all lessons except the first two
		return (
			<View key={syllable.id} style={styles.syllableCardContainer}>
				<Card onPress={() => handleCardPress(syllable, index)}>
					<View style={styles.cardContent}>
						<View style={styles.textContainer}>
							<Text style={styles.syllableText}>{syllable.Title}</Text>
						</View>
						<TouchableOpacity onPress={() => handleMenuPress(syllable)}>
							<Icon name="dots-three-vertical" size={20} color="black" />
						</TouchableOpacity>
					</View>
				</Card>
			</View>
		);
	};

	return (
		<SafeAreaView style={{ flex: 1 }}>
			{lessons && lessons.length > 0 ? (
				<Layout style={styles.container}>
					<View style={styles.header}>
						<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
							<Ionicons name="arrow-back" size={28} color="#000" />
						</TouchableOpacity>
						<View style={styles.titleContainer}>
							<Text style={[styles.heading, styles.boldText]}>{LessonTitle}</Text>
							<Text style={styles.heading}>{LessonSubTitle}</Text>
						</View>
					</View>
					<ScrollView contentContainerStyle={styles.scrollContainer}>
						{lessons.map(renderSyllableCard)}
					</ScrollView>
					<TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate("Post Lesson", { lessonId })}><Text style={styles.addButtonText}>Add lesson</Text></TouchableOpacity>
				</Layout>
			) : (
				<Layout style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
					<Text style={styles.heading}>{LessonTitle}</Text>
					<View style={styles.comingSoonContainer}>
						<Text style={styles.comingSoonText}>Coming Soon!</Text>
					</View>
				</Layout>
			)}

			<Modal
				visible={isModalVisible}
				backdropStyle={styles.backdrop}
				onBackdropPress={() => setModalVisible(false)}
			>
				<View style={[styles.modalContainer, { width: screenWidth * 0.8 }]}>
					<Text style={styles.modalTitle}>Options</Text>
					{selectedLesson && selectedLesson.Beats !== '0' && (
						<Button style={styles.modalButton} onPress={handleAddLyrics}>
							Add Lyrics
						</Button>
					)}
					<Button
						style={styles.modalButton}
						onPress={() => {
							setNewTitle(selectedLesson.Title);
							setEditModalVisible(true);
						}}
					>
						Edit Title
					</Button>
					<Button style={styles.modalButton} onPress={handleDeleteLesson}>
						Delete Lesson
					</Button>
					<Button style={styles.modalButton} onPress={() => setModalVisible(false)}>
						Cancel
					</Button>
				</View>
			</Modal>

			<Modal
				visible={editModalVisible}
				backdropStyle={styles.backdrop}
				onBackdropPress={() => setEditModalVisible(false)}
			>
				<View style={[styles.modalContainer, { width: screenWidth * 0.8 }]}>
					<Text style={styles.modalTitle}>Edit Lesson Title</Text>
					<TextInput
						style={styles.input}
						onChangeText={setNewTitle}
						value={newTitle}
						placeholder="Enter new title"
					/>
					<Button style={styles.modalButton} onPress={editLessonTitle}>Save</Button>
					<Button style={styles.modalButton} onPress={() => setEditModalVisible(false)}>Cancel</Button>
				</View>
			</Modal>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	addButton: {
		backgroundColor: '#000',
		padding: 16,
		borderRadius: 8,
		marginTop: 16,
		alignItems: 'center',
	},
	addButtonText: {
		color: '#fff',
		fontSize: 18,
		fontWeight: 'bold',
	},
	container: {
		flex: 1,
		padding: 16,
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginTop: 16,
	},
	backButton: {
		position: 'absolute',
		left: 16,
		top: 0,
		zIndex: 1,
	},
	titleContainer: {
		flex: 1,
		alignItems: 'center',
	},
	heading: {
		fontSize: 24,
		textAlign: 'center',
		marginBottom: 16,
		color: '#000',
	},
	boldText: {
		fontWeight: 'bold',
		fontSize: 36,
	},
	descriptionContainer: {
		marginBottom: 16,
	},
	description: {
		color: '#9f9fa4',
		textAlign: 'left',
		margin: 12,
		fontSize: 14,
	},
	scrollContainer: {
		flexGrow: 1,
	},
	cardContainer: {
		flex: 1,
		flexDirection: 'column',
	},
	syllableCardContainer: {
		// borderColor: 'red',
		marginVertical: 10,
		marginHorizontal: 8,
		marginBottom: 10,
		borderRadius: 4,
		backgroundColor: '#fff',
		shadowColor: '#000',
		shadowOpacity: 0.1,
		shadowRadius: 2,
		shadowOffset: { width: 2, height: 2 },
		elevation: 2,
	},
	cardContent: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	textContainer: {
		flex: 1,
	},
	syllableText: {
		fontSize: 18,
		fontWeight: 'bold',
		// textAlign: 'center',
		color: '#000',
	},
	backdrop: {
		backgroundColor: 'rgba(0, 0, 0, 0.5)',
	},
	modalContainer: {
		backgroundColor: '#fff',
		padding: 20,
		borderRadius: 10,
		// width: '170%',
		alignSelf: 'center',
	},
	modalTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		marginBottom: 10,
		textAlign: 'center',
		marginLeft: 8,
		color: '#000',
	},
	modalButton: {
		marginVertical: 6,
		backgroundColor: '#3366FF',
		borderColor: '#3366FF',
		marginBottom: 12,
		borderRadius: 12,
		elevation: 3,
	},
	comingSoonContainer: {
		backgroundColor: '#f5f5f5',
		padding: 16,
		borderRadius: 8,
		marginTop: 16,
	},
	comingSoonText: {
		fontSize: 18,
		textAlign: 'center',
		color: '#777',
	},
	input: {
		height: 40,
		borderColor: 'gray',
		borderWidth: 1,
		marginBottom: 12,
		paddingHorizontal: 10,
		borderRadius: 8,
		color: '#000',
	},
});

export default LessonScreen;
