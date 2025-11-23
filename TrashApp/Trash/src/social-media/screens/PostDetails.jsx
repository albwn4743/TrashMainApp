import { Alert, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {ScreenWrapper} from '../components/ScreenWrapper'
import { fetchPostDetails, createComment, removeComment,removePost } from '../services/postService';
import { hp, wp } from '../helpers/common';
import theme from '../constants/theme';
import { ScrollView } from 'react-native';
import PostCard from '../components/PostCard';
import Input from '../components/Input';
import { useAuth } from '../contexts/AuthContext';
import Loading from '../components/Loading';
import Icon from '../assets/Icons/Index';
import CommentItem from '../components/CommentItem';
import { supabase } from '../lib/supabase';

const PostDetails = () => {
  const navigation = useNavigation()
  const route = useRoute();
  const { postId } = route.params;
  
    const { user } = useAuth();
    const router = useRouter();
    const [startLoading, setStartLoading] = useState(true);
    const [post, setPost] = useState(null);
    const inputRef = useRef(null);
    const commentRef = useRef('');
    const [loading, setLoading] = useState(false);

    const handleNewComment = async (payload)=>{
      console.log('got new Comment:',payload.new)
      if( payload .new){
        let newComment = {...payload.new};
        let res = await getUserData(newComment.userId); 
        newComment.user= res.success? res.data:{};
        setPost(prevPost => {
          return {
            ...prevPost, comments: [ newComment,...prevPost.comments] 
          };
        });
      }
    }



    //console.log('postDetails',post);


    useEffect(() => {
      let commentChannel = supabase
      .channel('comments')
      .on('postgres_changes', { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'comments', 
          filter: `postId=eq.${postId}` 
      }, handleNewComment)
      .subscribe();
    
    getPostDetails();
    
        return () => {
          supabase.removeChannel(commentChannel);
        };
      }, []);

    const getPostDetails = async () => {
        console.log('Fetching post details for ID:', postId);
        let res = await fetchPostDetails(postId);
        if (res.success) {
            setPost(res.data);
            console.log('Post data:', res.data);
        } else {
            Alert.alert('Error', 'Could not fetch the post');
        }
        setStartLoading(false);
    };

    const onNewComment = async () => {
        if (!commentRef.current) return Alert.alert('Error', 'Comment cannot be empty');

        let data = {
            userId: user?.id,
            postId: post?.id,
            text: commentRef.current
        };

        console.log('Submitting comment:', data);

        if (!data.userId || !data.postId) {
            return Alert.alert('Error', 'Missing userId or postId');
        }

        setLoading(true);
        let res = await createComment(data);
        setLoading(false);

        if (res.success) {
            if (inputRef?.current) inputRef.current.clear();
            commentRef.current = '';
            getPostDetails(); // Refresh to show new comment
        } else {
            Alert.alert('Comment', res.msg);
        }
    };

    const onDeleteComment = async (comment)=>{
      console.log('Deleting comment:',comment);
      let res = await removeComment(comment?.id);
      if(res.success){
        setPost(prevPost=>{
          let updatePost = {...prevPost};
          updatePost.comments = updatePost.comments.filter(c=>c.id!==comment.id);
          return updatePost;
        })
      }else{
        Alert.alert('Error', 'Failed to delete comment',res.msg);
      }
    }
    const onDeletePost = async(item)=>{
      //console.log('delete post:' , item);
      //delete Post here
      let res = await removePost(postId);
      if (res.success){
        navigation.goBack();

      }else {
        Alert.alert ('post',res.msg);
      }


    }

    if (startLoading) {
        return (
            <View style={styles.center}>
                <Loading />
            </View>
        );
    }

    if(!post){
      return(
        <View style={[styles.center,{justifyContent : 'flex-start', marginTop:100 }]}>
            <Text style={styles.notFound}>No post found</Text>
        </View>
      )
    }

    return (
        <View style={styles.container}>
          
          <StatusBar/>
            <ScrollView showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
                <PostCard
                    item={{...post,comments:[{count: post?.comments?.length}]}}
                    currentUser={user}
                    router={router}
                    hasShadow={false}
                    showMoreIcon={false}
                    showDelete={true}
                    onDelete={onDeletePost}
                />

                {/* Comment Input */}
                <View style={styles.inputContainer}>
                    <Input
                        inputRef={inputRef}
                        onChangeText={(value) => (commentRef.current = value)}
                        placeholder="Write a comment..."
                        placeholderTextColor={theme.colors.textLight}
                        containerStyle={{ flex: 1, height: hp(6.2), borderRadius: theme.radius.xl }}
                    />

                    {loading ? (
                        <View style={styles.loading}>
                            <Loading size="small" />
                        </View>
                    ) : (
                        <TouchableOpacity style={styles.sendIcon} onPress={onNewComment}>
                            <Icon name="send" color={theme.colors.primaryDark} />
                        </TouchableOpacity>
                    )}
                </View>
                {/*comment lists*/}
                <View style={{marginVertical: 15,gap: 17}}>
                  {
                    post?.comments?.map(comment=>
                      <CommentItem
                       key={comment?.id?.toString()}
                        item={comment}
                        onDelete = {onDeleteComment}
                        canDelete = {user.id == comment.userId || user.id == post.userId}
                        />
                    )
                  }

                  {
                    post?.comments?.length==0 && (
                      <Text style= {{color:theme.colors.text,marginLeft:5}}>
                        Be first to Comment
                      </Text>
                    )
                  }
                </View>
            </ScrollView>
            
        </View>
      
    );
};

export default PostDetails;

const styles = StyleSheet.create({
    container: {
        
        flex: 1,
        backgroundColor: 'white',
        paddingVertical: wp(17),
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    list: {
        paddingHorizontal: wp(4),
    },
    sendIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.8,
        borderColor: theme.colors.primary,
        borderRadius: theme.radius.lg,
        height: hp(5.8),
        width: hp(5.8),
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notFound:{
      fontSize: hp(2.5),
      color: theme.colors.text,
      fontWeight:theme.fonts.medium

    },
    loading: {
        height: hp(5.8),
        width: hp(5.8),
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ scale: 1.3 }],
    },
});