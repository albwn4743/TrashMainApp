import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import ScreenWrapper from '../components/ScreenWrapper';
import theme from '../constants/theme';
import Icon from '../assets/Icons/Index';
import { TextInput, StatusBar } from 'react-native'; // Use 'react-native' instead of 'react-native-web'
import Button from '../components/Button';
import BackButton from '../components/BackButton';
//import { useRoute } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { hp, wp } from '../helpers/common';
import Input from '../components/Input';
import { supabase } from '../lib/supabase';
import { useNavigation } from '@react-navigation/native';


const SignUp = () => {
  const navigation = useNavigation();
  const router = useRouter();
  const emailRef=useRef("");
  const nameRef=useRef("");
  const passwordRef=useRef("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async() => {
    if(!emailRef.current || !passwordRef.current){
      Alert.alert('Sign Up',"Please fill the fields!");
      return;
    }
    let name = nameRef.current.trim();
    
    let email = emailRef.current.trim();
    
    let password = passwordRef.current.trim();

    setLoading(true);
    const {data:{session},error} = await supabase.auth.signUp({
      email,
      password,
      options: {
        data:{
          name
        }
      }
    });
    setLoading(false);

    // console.log('session',session);
    // console.log('error',error);

    if(error) {
      Alert.alert('Sign Up',error.message); 
    }
  
  }

  return (
    <ScreenWrapper bg ='white'>
      <StatusBar style="dark"/>
      <View style={styles.container}>
        <BackButton router={ router}/>
        {/*Welcome*/}

        <View>
          <Text style={styles.welcomeText}>Let's,</Text>
          <Text style={styles.welcomeText}>Get Started </Text>
        </View>

        {/*Welcome*/}

        <View style={styles.form}>
          <Text style={{fontSize:hp(1.5),color:theme.colors.text}}>
            Please fill the details to create a new account
          </Text>
          <Input
          icon={<Icon name="user" size={26} strokeWidth={1.6}/>}
          placeholder="Enter You Username"
          onChangeText={value=>nameRef.current=value}
          />
          <Input
          icon={<Icon name="mail" size={26} strokeWidth={1.6}/>}
          placeholder="Enter Your Email"
          onChangeText={value=>emailRef.current=value}
          />
          <Input
          icon={<Icon name="lock" size={26} strokeWidth={1.6}/>}
          placeholder="Enter Your Password"
          secureTextEntry
          onChangeText={value=>passwordRef.current=value}
          />
  

            {/*loginButton*/}
            <Button title={'Sign Up'} loading={loading} onPress={onSubmit}/>
        </View>
        {/*footer*/}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => navigation.navigate('login')}>
            <Text style={[styles.footerText,{color:theme.colors.primaryDark,fontWeight:theme.fonts.semibold}]}>
              Login
            </Text>
          </Pressable>
  
        </View>
      </View>
    </ScreenWrapper>
  )
}

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 45,
    paddingHorizontal: wp(5),
  },
  form:{
    gap:25

  },

  welcomeText: {
    fontSize: hp(4),
    fontWeight: theme.fonts.bold,
    color: theme.colors.text,
  },

  forgotPassword: {
    textAlign: 'right',
    fontWeight: theme.fonts.semibold,
    color: theme.colors.text,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },

  footerText: {
    textAlign: 'center',
    color: theme.colors.text,
    fontSize: hp(1.6),
  },
});
