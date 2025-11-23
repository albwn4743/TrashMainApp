import { supabase } from "../lib/supabase";
import { uploadFile } from "./imageService";

export const createOrUpdatePost = async (post) => {
  try {
    // Upload file if available
    if (post.file && typeof post.file === 'object') {
      let isImage = post?.file?.type === 'image';
      let folderName = isImage ? 'postImages' : 'postVideos';
      
      console.log('Uploading file to folder:', folderName);
      
      let fileResult = await uploadFile(folderName, post?.file?.uri, isImage);
      
      if (fileResult.success) {
        console.log('File uploaded successfully:', fileResult.data);
        post.file = fileResult.data;
      } else {
        console.log('File upload failed:', fileResult.msg);
        return fileResult;
      }
    }

    console.log('Post data:', post);

    const { data, error } = await supabase
      .from('posts')
      .upsert(post)
      .select()
      .single();

    if (error) {
      console.log('Error creating/updating post:', error);
      return { success: false, msg: 'Could not create your post' };
    }

    console.log('Post created/updated successfully:', data);

    return { success: true, data: data };

  } catch (error) {
    console.log('Error in createOrUpdatePost function:', error);
    return { success: false, msg: 'Could not create your post' };
  }
};

export const fetchPost = async (limit=10) => {
  try{
    const {data, error} = await supabase
      .from('posts')
      .select('*, user:users(id,name,image), postLikes(*),comments(count)')
      .order('created_at',{ascending: false})
      .limit(limit);

    if(error) {
      console.log('fetchPosts Error:', error);
      return { success: false, msg: 'Could not fetch your post' };
    }
    return { success: true, data:data };
  }
  catch (error) {
    console.log('fetchPosts Error:', error);
    return { success: false, msg: 'Could not fetch your post' };
  }
};

export const createPostLike = async (data) => {
  try{
    // Check if data has the required fields
    if (!data.userId || !data.postId) {
      return { success: false, msg: 'Missing userId or postId' };
    }
    
    const{data: likeData, error} = await supabase
      .from('postLikes')
      .insert({
        userId: data.userId,
        postId: data.postId
      })
      .select()
      .single();   

    if(error) {
      console.log('PostLike Error:', error);
      return { success: false, msg: 'Could not like the post' };
    }
    return { success: true, data: likeData };
  }
  catch (error) {
    console.log('Postlike Error:', error);
    return { success: false, msg: 'Could not like the post' };
  }
};

export const removePostLike = async (userId, postId) => {
  try{
    // Fix the parameter order here - it was reversed in your original code
    const{data, error} = await supabase
      .from('postLikes')
      .delete()
      .eq('userId', userId)
      .eq('postId', postId);   

    if(error) {
      console.log('Remove PostLike Error:', error);
      return { success: false, msg: 'Could not remove the like' };
    }
    return { success: true, data };
  }
  catch (error) {
    console.log('Remove Postlike Error:', error);
    return { success: false, msg: 'Could not remove the like' };
  }
};

export const fetchPostDetails = async (postId) => {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(`
        *,
        user:users(id, name, image),
        postLikes(*),
        comments(*, user:users(id, name, image))
      `)
      .eq("id", postId)
      .order("created_at", { ascending: false, foreignTable: "comments" }) // Corrected syntax
      .single(); // This ensures only one post is fetched

    if (error) {
      console.log("fetchPostDetails Error:", error);
      return { success: false, msg: "Could not fetch the post" };
    }

    console.log("Post details fetched:", data);
    return { success: true, data };
  } catch (error) {
    console.log("fetchPostDetails Error:", error);
    return { success: false, msg: "Could not fetch the post" };
  }
};


export const createComment = async (comment) => {
  try {
    console.log('Submitting comment:', comment);

    if (!comment.userId || !comment.postId || !comment.text) {
      console.log('Missing fields:', comment);
      return { success: false, msg: 'Missing userId, postId, or text' };
    }

    const { data: commentData, error } = await supabase
      .from('comments')
      .insert({
        userId: comment.userId,
        postId: comment.postId,
        text: comment.text
      })
      .select()
      .single();

    if (error) {
      console.log('Comment Error:', error);
      return { success: false, msg: 'Could not comment on the post' };
    }

    console.log('Comment created successfully:', commentData);
    return { success: true, data: commentData };
  } catch (error) {
    console.log('Comment Error:', error);
    return { success: false, msg: 'Could not comment on the post' };
  }
};

export const removeComment = async (commentId) => {
  try{
    // Fix the parameter order here - it was reversed in your original code
    const{data, error} = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId);   

    if(error) {
      console.log('Remove comment Error:', error);
      return { success: false, msg: 'Could not remove the comment' };
    }
    return { success: true, data:{commentId} };
  }
  catch (error) {
    console.log('Remove comment Error:', error);
    return { success: false, msg: 'Could not remove the comment' };
  }
};

export const removePost = async (postId) => {
  try{
    // Fix the parameter order here - it was reversed in your original code
    const{data, error} = await supabase
      .from('posts')
      .delete()
      .eq('id', postId);   

    if(error) {
      console.log('Remove ppost Error:', error);
      return { success: false, msg: 'Could not remove post' };
    }
    return { success: true, data:{postId} };
  }
  catch (error) {
    console.log('Remove post Error:', error);
    return { success: false, msg: 'Could not remove post' };
  }
};