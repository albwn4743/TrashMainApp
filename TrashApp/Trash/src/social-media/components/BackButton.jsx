import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from '../assets/Icons/Index';
import theme from '../constants/theme';
import { useNavigation, useRoute } from '@react-navigation/native';

const BackButton = ({ size = 35, router}) => {
  const navigation = useNavigation()
  return (
    <Pressable onPress={()=>navigation.goBack()    }style={styles.button}>
    <Icon name="arrowLeft" strokeWidth={2.5} size={size} color={theme.colors.text} />
  </Pressable>
  
  )
}

export default BackButton;

const styles = StyleSheet.create({
  button:{
    alignSelf:'flex-start',
    padding: '5px',
    borderRadius:theme.radius.sm,
    backgroundColor:'rgba(148, 144, 144, 0.7)',
  }
})