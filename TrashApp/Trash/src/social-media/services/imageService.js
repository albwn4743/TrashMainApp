import * as FileSystem from 'expo-file-system';
import { decode } from 'base64-arraybuffer';
import { supabase } from '../lib/supabase';
import { supabaseUrl } from '../constants';

// Get the Supabase file URL
export const getSupabaseFileUrl = (filePath) => {
    if (filePath && typeof filePath === 'string' && filePath.trim() !== '') {
        return `${supabaseUrl}/storage/v1/object/public/uploads/${filePath}`;
    }
    console.warn('Invalid filePath provided:', filePath);
    return null; // Return null for invalid filePath
};

export const downloadFile = async(url)=>{
    try{
        const {uri} = await FileSystem.downloadAsync(url,getLocalFilePath(url));
        return uri;
    }catch(error){
        return null; // Return null for
    }
}
export const getLocalFilePath = filePath=>{
    let fileName = filePath.split('/').pop();
    return `${FileSystem.documentDirectory}${fileName}`;
}
// Get the user image source
export const getUserImageSrc = (imagePath) => {
    if (imagePath) {
        const supabaseImageUrl = getSupabaseFileUrl(imagePath);
        console.log('Supabase Image URL:', supabaseImageUrl);
        return supabaseImageUrl || require('../assets/images/defaultUser.png');
    } else {
        try {
            const defaultImage = require('../assets/images/defaultUser.png');
            console.log('Default Image:', defaultImage);
            return defaultImage;
        } catch (error) {
            console.error('Error loading default image:', error);
            return null; // Fallback in case the default image fails to load
        }
    }
};

// Upload a file to Supabase storage
export const uploadFile = async (folderName, fileUri, isImage = true) => {
    try {
        // Generate file path
        const filename = getFilePath(folderName, isImage);

        // Read the file as Base64
        const fileBase64 = await FileSystem.readAsStringAsync(fileUri, {
            encoding: FileSystem.EncodingType.Base64,
        });

        // Decode Base64 to ArrayBuffer
        const imageData = decode(fileBase64);

        // Upload the file to Supabase
        const { data, error } = await supabase.storage
            .from('uploads')
            .upload(filename, imageData, {
                cacheControl: '3600',
                upsert: false,
                contentType: isImage ? 'image/*' : 'video/*',
            });

        if (error) {
            console.error('Error uploading file:', error);
            return { success: false, msg: 'Could not upload file' };
        }

        console.log('File uploaded successfully:', data);
        return { success: true, data: data.path }; // Return the file path

    } catch (error) {
        console.error('Error uploading file:', error);
        return { success: false, msg: 'Could not upload file' };
    }
};

// Generate a file path for upload
export const getFilePath = (folderName, isImage) => {
    const timestamp = new Date().getTime();
    return `${folderName}/${timestamp}${isImage ? '.png' : '.mp4'}`;
};