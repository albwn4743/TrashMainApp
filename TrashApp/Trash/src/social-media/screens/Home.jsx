
import React, { useEffect, useState } from 'react'
import ScreenWrapper from '../components/ScreenWrapper'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { hp, wp } from '../helpers/common'
import theme from '../constants/theme'
import Icon from '../assets/Icons/Index';
import { useNavigation } from '@react-navigation/native';
import {  useRouter } from 'expo-router'
import Avatar from '../components/Avatar'
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { fetchPost } from '../services/postService';
import PostCard from '../components/PostCard';
import Loading from '../components/Loading';
import { getUserData } from '../services/userService';

var limit = 0;

const Home = () => {
  const navigation = useNavigation();
  const { user, setAuth } = useAuth();
  const router = useRouter();
  const [post, setPost] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const handlePostEvent = async (payload) => {
    if (payload.eventType == 'INSERT' && payload?.new?.id) {
      let newPost = { ...payload.new };
      let res = await getUserData(newPost.userId);
      newPost.postLikes = [];
      newPost.comments = [{count:0}]
      newPost.user = res.success ? res.data : {};
      setPost(prevPosts => [newPost, ...prevPosts]);
    }
    if (payload.eventType == 'DELETE' && payload.old.id) {
      setPost(prevPosts => {
        let updatedPosts = prevPosts.filter(post => post.id != payload.old.id);
        return updatedPosts;
      });
    }
    
  };

  useEffect(() => {
    let postChannel = supabase
      .channel('posts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, handlePostEvent)
      .subscribe();
    return () => {
      supabase.removeChannel(postChannel);
    };
  }, []);

  const getPost = async () => {
    if (!hasMore) return;
    limit = limit + 4;
    console.log('fetching Posts:', limit);
    let res = await fetchPost(limit);
    if (res.success) {
      if (post.length == res.data.length) setHasMore(false);
      setPost(res.data);
    }
  };

  return (
    <ScreenWrapper bg="white">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Trash Media</Text>
          <View style={styles.icons}>

            <Pressable onPress={() => navigation.navigate('NewPost')}>
              <Icon name="plus" size={hp(3)} strokeWidth={2} color={theme.colors.text} />
            </Pressable>
            <Pressable onPress={() => navigation.navigate('Profiles')}>
              <Avatar
                uri={user?.image}
                size={hp(4.3)}
                rounded={theme.radius.sm}
                style={{ borderWidth: 2 }}
              />
            </Pressable>
          </View>
        </View>

        {/* Posts */}
        <FlatList
          data={post}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listStyle}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard item={item} currentUser={user} router={router} />
          )}
          onEndReached={() => {
            getPost();
            console.log('got to the end');
          }}
          onEndReachedThreshold={0}
          ListFooterComponent={
            hasMore ? (
              <View style={{ marginVertical: post.length == 0 ? 200 : 30 }}>
                <Loading />
              </View>
            ) : (
              <View style={{ marginVertical: 30 }}>
                <Text style={styles.noPosts}>No more posts</Text>
              </View>
            )
          }
        />
      </View>
    </ScreenWrapper>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginHorizontal: wp(4),
  },
  title: {
    color: theme.colors.text,
    fontSize: hp(3.2),
    fontWeight: theme.fonts.bold,
  },
  avatarImage: {
    height: hp(4.3),
    width: hp(4.3),
    borderRadius: theme.radius.sm,
    borderCurve: 'continuous',
    borderColor: theme.colors.gray,
    borderWidth: 3,
  },
  icons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
  },
  listStyle: {
    paddingTop: 20,
    paddingHorizontal: wp(4),
  },
  noPosts: {
    fontSize: hp(2),
    textAlign: 'center',
    color: theme.colors.text,
  },
  pill: {
    position: 'absolute',
    right: -10,
    top: -4,
    height: hp(2.2),
    width: hp(2.2),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: theme.colors.roseLight,
  },
  pillText: {
    color: 'white',
    fontSize: hp(1.2),
    fontWeight: theme.fonts.bold,
  },
});
