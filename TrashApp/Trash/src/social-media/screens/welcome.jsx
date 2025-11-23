import React from 'react';
import ScreenWrapper from '../components/ScreenWrapper';
import { useNavigation } from '@react-navigation/native'
import { Text, View, StyleSheet, Image, StatusBar, Pressable } from 'react-native';
import {wp,hp} from '../helpers/common'
import theme from '../constants/theme'
import Button from '../components/Button';
import { useRouter } from 'expo-router';

  // Assuming the file is named ScreenWrapper.js

const MyScreen = () => {
  const navigation = useNavigation();
  const router = useRouter();
  return (
    <ScreenWrapper bg="white">
        <StatusBar style="dark"/>
        <View style={styles.container}>

            {/*Welcome image*/}
            <Image style={styles.welcomeImage} resizeMode='contain' source={require('../assets/images/social.png')}
            />

            {/*Title*/}
            <View style={{gap:20}}>
                <Text style={styles.title}>TRASH MEDIA</Text>
                <Text style={styles.punchLine}>Welcome To our App!</Text>
            </View>

            {/*Title*/}
            <View style={styles.footer}>
            <Button
               title="Getting Started" 
               buttonStyle={{marginHorizontal:wp(3)}}
               onPress={() => navigation.navigate('SignUp')}

              />
              <View style={styles.BottomTextContainer}>
                <Text style={styles.logginText}>
                  Already have an account?
                </Text>
                <Pressable onPress={() => navigation.navigate('login')}>
                  <Text style={[styles.logginText,{color:theme.colors.primary, fontWeight:theme.fonts.semibold }]}>
                    Login
                  </Text>
                </Pressable>
              </View>
              
            </View>
              

            </View>
    </ScreenWrapper>
  );
};

export default MyScreen;

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'white',
        paddingHorizontal:wp(5)

    },
    welcomeImage: {
        //position: 'absolute', // Enables manual positioning
        //top: 100,
        height: hp(45),
        width: wp(80), // Set a width to match the aspect ratio
        alignItems: 'center',
        borderRadius: 20, // Adjust this value for the desired roundness
        overflow: 'hidden', // Ensures the image respects the rounded corners
    },
    title:{
        color:theme.colors.text,
        fontSize:hp(4),
        textAlign:'center',
        fontWeight:theme.fonts.extraBold,
    },
    punchLine:{
        textAlign:'center',
        paddingHorizontal:wp(5),
        fontSize:hp(1.5),
        color:theme.colors.text,
     },
     footer: {
      gap:30,
      marginTop: 70,
      //marginLeft:150, // Ensure there's space for the button
      width: '100%',  // Full width to avoid overflow
      //justifyContent: 'center',
      //alignItems: 'center',
    },
    BottomTextContainer:{
      flexDirection:'row',
      justifyContent:'center',
      alignItems:'center',
      gap: 5
    },
    logginText:{
      textAlign:'center',
      color:theme.colors.text,
      fontSize:hp(1.5),
    }
});
