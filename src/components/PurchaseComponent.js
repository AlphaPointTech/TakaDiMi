import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import COLORS from '../constants/colors';
import { useNavigation } from '@react-navigation/native';

const PurchaseComponent = () => {
    const navigation=useNavigation()
    return (
        <TouchableOpacity style={styles.main} onPress={()=>navigation?.navigate("subscriptions")}>
            <View style={styles.container}>
            <Image source={require("../assets/images/musical-note.png")} style={styles.image} />
            <Text style={styles.text}>Access all lessons </Text>
            <View style={styles.textBox}>
                <Text style={styles.text2}>Click Now </Text>
            </View>
            </View>
        </TouchableOpacity>
    );
}
const styles=StyleSheet.create({
    main:{
        width:'100%',
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        marginVertical:10
    },  
    container:{
        width:'90%',
        height:100,
        backgroundColor:COLORS.secondary,
        position:'relative',
        borderRadius:20
    },
    image:{
        width:'100%',
        height:100,
        position:'absolute',
        resizeMode:'cover',
        borderRadius:20
    },
    text:{
        position:'absolute',
        right:20,
        top:10,
        color:COLORS.white,
        fontSize:30,
        fontWeight:'bold'

    },
    textBox:{
        position:'absolute',
        right:20,
        top:50,
        backgroundColor:COLORS.white,
        paddingHorizontal:10,
    },
    text2:{
        
        color:COLORS.black,
        fontSize:17,
        fontWeight:'bold',
    }
})

export default PurchaseComponent;
