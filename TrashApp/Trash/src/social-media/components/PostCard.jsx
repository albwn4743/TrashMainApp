import { Share, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, stripHtmltags, wp } from '../helpers/common';
import theme from '../constants/theme';
import Avatar from './Avatar';
import moment from 'moment';
import Icon from '../assets/Icons/Index';
import RenderHtml from 'react-native-render-html';
import { Image } from 'expo-image';
import { downloadFile, getSupabaseFileUrl } from '../services/imageService';
import { Video } from 'expo-av';
import { createPostLike, removePostLike } from '../services/postService';
import Loading from './Loading';
import { useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';

const textStyle = {
    color: "black",
    fontSize: hp(1.75),
}
const tagsStyles = {
    div: textStyle,
    p: textStyle,
    ol: textStyle,
    h1: {
        color: "black"
    },
    h4: {
        color: "black"
    }
}

const PostCard = ({ item, currentUser, hasShadow = true, showMoreIcon = true, showDelete=false, onDelete=()=>{} }) => {
    const navigation = useNavigation()
    const router = useRouter(); // Get router directly in the component
    
    const shadowStyles = {
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 1,
    };

    // Initialize likes state with the item's postLikes
    const [likes, setLikes] = useState([]);
    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        // This ensures likes state is reset when item changes
        if (item?.postLikes) {
            setLikes(item.postLikes);
        } else {
            setLikes([]);
        }
    }, [item]); // Depend on item to re-run when item changes

    const createdAt = moment(item?.created_at).format('MMM DD');
    
    // Check if the current user has liked this post
    const liked = likes.some(like => like.userId === currentUser?.id);
    
    const openPostDetails = () => {
        if(!showMoreIcon) return null;
        // Corrected navigation to the modal screen
        navigation.navigate('PostDetails', { postId: item?.id });

    };

    const onLike = async () => {
        if (liked) {
            // User already liked the post, so remove the like
            // Update UI immediately for responsive feel
            const updatedLikes = likes.filter(like => like.userId !== currentUser?.id);
            setLikes(updatedLikes);
            
            // Call API to remove the like
            const res = await removePostLike(currentUser?.id, item?.id);
            console.log('removed like:', res);
            
            if (!res.success) {
                // If API call fails, restore previous likes state
                setLikes(likes);
                Alert.alert('Post', 'Something Went Wrong!');
            }
        } else {
            // User is liking the post
            const newLike = {
                userId: currentUser?.id,
                postId: item?.id
            };
            
            // Update UI immediately
            setLikes([...likes, newLike]);
            
            // Call API to add the like
            const res = await createPostLike(newLike);
            console.log('Added like:', res);
            
            if (!res.success) {
                // If API call fails, restore previous likes state
                setLikes(likes);
                Alert.alert('Post', 'Something Went Wrong!');
            } else if (res.data) {
                // If successful, update with the actual data from the server
                // to get the proper ID and any other fields
                const updatedLikes = [...likes.filter(like => like.userId !== currentUser?.id), res.data];
                setLikes(updatedLikes);
            }
        }
    };

    const handlePostDelete = ()=>{
        Alert.alert('Confirm', 'Are you sure you want to Delete Comment ?', [
                      {
                        text: 'Cancel',
                        onPress: () => console.log('Cancelled'),
                        style: 'cancel',
                      },
                      {
                        text: 'Delete',
                        onPress: () => onDelete(item), // Fixed: Wrap in a callback
                        style: 'destructive',
                      },
                    ]);

    }
    
    const onShare = async () => {
        if (loading) return; // Prevent multiple clicks
        
        try {
            setLoading(true);
            
            const content = {};
            const tasks = [];
            
            if (item?.body) {
                tasks.push(
                    Promise.resolve().then(() => {
                        content.message = stripHtmltags(item?.body);
                    })
                );
            }
            
            if (item?.file) {
                const fileUrl = getSupabaseFileUrl(item?.file);
                
                if (fileUrl) {
                    tasks.push(
                        downloadFile(fileUrl).then(localUri => {
                            if (localUri) content.url = localUri;
                        })
                    );
                }
            }
            
            await Promise.all(tasks);
            
            if (Object.keys(content).length > 0) {
                await Share.share(content);
            } else {
                Alert.alert("Nothing to Share", "This post has no content to share.");
            }
        } catch (error) {
            console.error("Share error:", error);
        } finally {
            setLoading(false); // Reset loading state after sharing completes
        }
    };
    console.log('post item comments: ', item?.comments);
    
    return (
        <View style={[styles.container, hasShadow && shadowStyles]}>
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <Avatar
                        size={hp(4.5)}
                        uri={item?.user?.image}
                        rounded={theme.radius.md}
                    />
                    <View style={{ gap: 2 }}>
                        <Text style={styles.username}>{item?.user?.name}</Text>
                        <Text style={styles.postTime}>{createdAt}</Text>
                    </View>
                </View>
                {
                    showMoreIcon && (
                        <TouchableOpacity onPress={openPostDetails}>
                        <Icon name="threeDots" size={hp(3.4)} strokeWidth={3} color={theme.colors.text} />
                    </TouchableOpacity>
                    )
                }
                {
                    showDelete && currentUser.id == item?.userId && (
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={handlePostDelete}>
                                <Icon name="delete" size={hp(2.5)} strokeWidth={3} color={theme.colors.rose} />
                            </TouchableOpacity>
                        </View>
                    )
                }

                
            </View>
            {/* post Body */}
            <View style={styles.content}>
                <View style={styles.postBody}>
                    {
                        item?.body && (
                            <RenderHtml
                                contentWidth={wp(100)}
                                source={{ html: item?.body }}
                                tagsStyles={tagsStyles}
                            />
                        )
                    }
                </View>

                {/* Post Image */}
                {typeof item?.file === "string" && item.file.includes('postImages') && (
                    <Image
                        source={getSupabaseFileUrl(item?.file)}
                        transition={100}
                        style={styles.postMedia}
                        contentFit='cover'
                    />
                )}

                {/* Post Video */}
                {typeof item?.file === "string" && item.file.includes('postVideos') && (
                    <Video
                        style={[styles.postMedia, { height: hp(30) }]}
                        source={{ uri: getSupabaseFileUrl(item?.file) }}
                        useNativeControls
                        resizeMode='cover'
                        isLooping
                    />
                )}

            </View>
            {/*like,comment and share*/}
            <View style={styles.footer}>
                <View style={styles.footerButton}>
                    <TouchableOpacity onPress={onLike}>
                        <Icon 
                            name="heart" 
                            size={24} 
                            fill={liked ? theme.colors.rose : 'transparent'} 
                            color={liked ? theme.colors.rose : theme.colors.textLight} 
                        />
                    </TouchableOpacity>
                    <Text style={styles.count}>
                        {likes?.length}
                    </Text>
                </View>
                <View style={styles.footerButton}>
                    <TouchableOpacity onPress={openPostDetails}>
                        <Icon name="comment" size={24} color={theme.colors.textLight} />
                    </TouchableOpacity>
                    <Text style={styles.count}>
                        {Array.isArray(item?.comments) && item.comments.length > 0 ? item.comments[0].count : 0}
                    </Text>

                </View>
                <View style={styles.footerButton}>
                    {loading ? (
                        <Loading size="small" />  // Show Loading Indicator
                    ) : (
                        <TouchableOpacity onPress={onShare}>
                            <Icon name="share" size={24} color={theme.colors.textLight} />
                        </TouchableOpacity>
                    )}
                </View>

            </View>
        </View>
    );
};

export default PostCard;

const styles = StyleSheet.create({
    container: {
        gap: 10,
        marginBottom: 15,
        borderRadius: theme.radius.xxl * 1.1,
        borderCurve: 'continuous',
        padding: 10,
        paddingVertical: 12,
        backgroundColor: 'white',
        borderWidth: 0.5,
        borderColor: theme.colors.gray,
        shadowColor: '#800',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    postBody: {
        marginLeft: 5,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    footerButton: {
        marginLeft: 5,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },
    count: {
        color: theme.colors.text,
        fontSize: hp(1.8),
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    username: {
        fontSize: hp(1.7),
        color: theme.colors.textDark,
        fontWeight: theme.fonts.medium,
    },
    postTime: {
        fontSize: hp(1.4),
        color: theme.colors.textLight,
        fontWeight: theme.fonts.medium,
    },
    content: {
        gap: 10,
    },
    postMedia: {
        height: hp(40),
        width: '100%',
        borderRadius: theme.radius.xl,
        borderCurve: 'continuous',
    },
});