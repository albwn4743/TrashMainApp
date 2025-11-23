import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Pressable, Alert } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { hp, wp } from '../helpers/common';
import theme from '../constants/theme';
import Avatar from '../components/Avatar';
import { useAuth } from '../contexts/AuthContext';
import TextEditor from '../components/TextEditor';
import { useRouter } from 'expo-router';
import Icon from '../assets/Icons/Index';
import Button from '../components/Button';
import * as ImagePicker from 'expo-image-picker';
import { Video } from 'expo-av';
import { createOrUpdatePost } from '../services/postService';
import { useNavigation } from '@react-navigation/native';

const NewPost = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const bodyRef = useRef('');
  const editorRef = useRef(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  // Define the getFileType function to check the file type (image or video)
  const getFileType = (file) => {
    const mimeType = file?.type || '';
    return mimeType.startsWith('video') ? 'video' : 'image';
  };

  const onPick = async (isImage) => {
    const mediaConfig = {
      mediaTypes: isImage ? ImagePicker.MediaTypeOptions.Images : ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: true,
      aspect: isImage ? [4, 3] : undefined,
      quality: 1,
    };

    const result = await ImagePicker.launchImageLibraryAsync(mediaConfig);
    if (!result.canceled) {
      console.log('Selected File:', result.assets[0]);
      setFile(result.assets[0]); // Save the file to state
    }
  };

  const onSubmit = async () => {
    // console.log('body:',bodyRef.current);
    // console.log('file:',file);
    if(!bodyRef.current&&!file){
      Alert.alert('Please choose an image or add a writeup')
      return;
    }
    let data = {
      file,
      body:bodyRef.current,
      userId:user?.id
    }
    setLoading(true);
    let res = await createOrUpdatePost(data);
    setLoading(false);
    if(res.success){
      setFile(null);
      bodyRef.current = '';
      editorRef.current?.setContentHTML('');
      navigation.navigate('SocialHome')
    }else{
      Alert.alert('Post', res.msg);
    }
  };

  return (
    <ScreenWrapper bg="white">
      <View style={styles.container}>
        <Header title="Create Post" />
        <ScrollView contentContainerStyle={{ gap: 20 }}>
          {/* Avatar */}
          <View style={styles.header}>
            <Avatar uri={user?.image} size={hp(6.5)} rounded={theme.radius.xl} />
            <View style={{ gap: 2 }}>
              <Text style={styles.username}>{user?.name}</Text>
              <Text style={styles.publicText}>public</Text>
            </View>
          </View>

          {/* TextEditor */}
          <View style={styles.textEditor}>
            <TextEditor editorRef={editorRef} onChange={(body) => (bodyRef.current = body)} />
          </View>

          {/* File Preview */}
          {file && (
            <View style={styles.file}>
              {
                getFileType(file) === 'video' ? (
                  <Video 
                      style={{flex:1}}
                      source={{ uri: file.uri }}
                      useNativeControls
                      resizeMode="cover"
                      isLooping
                      />
                       // Handle video preview here (if needed)
                ) : (
                  <Image
                    source={{ uri: file.uri }}
                    style={styles.imagePreview}
                    resizeMode="cover"
                  />
                )
              }
              <Pressable style={styles.closeIcon} onPress={()=>setFile(null)}>
                <Icon name="delete"size={20} color="white" />
              </Pressable>
            </View>
          )}

          {/* Media section */}
          <View style={styles.media}>
            <Text style={styles.addImageText}>Add your Media</Text>
            <View style={styles.mediaIcons}>
              <TouchableOpacity onPress={() => onPick(true)}>
                <Icon name="image" size={30} color="black" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onPick(false)}>
                <Icon name="video" size={35} color="black" />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Submit Button */}
        <View style={styles.buttonContainer}>
          <Button
            style={styles.buttonStyle}
            buttonStyle={{ height: hp(6.2) }}
            title="Post"
            loading={loading}
            onPress={onSubmit}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
    gap: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  username: {
    fontSize: hp(2.2),
    fontWeight: theme.fonts.semibold,
    color: theme.colors.text,
  },
  publicText: {
    fontSize: hp(1.7),
    fontWeight: theme.fonts.medium,
    color: theme.colors.textLight,
  },
  textEditor: {
    marginTop: 10,
  },
  media: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    padding: 10,
    paddingHorizontal: 18,
    borderRadius: theme.radius.xl,
    borderColor: theme.colors.gray,
  },
  mediaIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  addImageText: {
    fontSize: hp(1.9),
    fontWeight: theme.fonts.semibold,
    color: theme.colors.text,
  },
  buttonContainer: {
    paddingHorizontal: wp(2),
    marginBottom: hp(6),
  },
  file: {
    height: hp(30),
    width: '100%',
    borderRadius: theme.radius.xl,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    borderRadius: theme.radius.xl,
  },
  closeIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding:7,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 0, 0, 0.6)',
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.4,
  },
});

export default NewPost;
