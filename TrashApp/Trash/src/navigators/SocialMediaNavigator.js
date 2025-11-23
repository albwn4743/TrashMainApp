// import React from "react";
// import { createStackNavigator } from "@react-navigation/stack";

// // Import social media screens
// import Home from "../social-media/screens/Home";
// import EditProfile from "../social-media/screens/EditProfile";
// import NewPost from "../social-media/screens/newPost";
// import Notifications from "../social-media/screens/Notifications";
// import PostDetails from "../social-media/screens/PostDetails";
// import Profiles from "../social-media/screens/Profiles";
// import SocialLogin from "../social-media/screens/login";
// import SocialSignUp from "../social-media/screens/signUp";
// import Welcome from "../social-media/screens/welcome";
// import Login from "../social-media/screens/login";
// import SignUp from "../social-media/screens/signUp";

// const Stack = createStackNavigator();

// const SocialMediaNavigator = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="SocialWelcome">
//       <Stack.Screen name="SocialWelcome" component={Welcome} />
//       <Stack.Screen name="Home" component={Home} />
//       <Stack.Screen name="EditProfile" component={EditProfile} />
//       <Stack.Screen name="NewPost" component={NewPost} />
//       <Stack.Screen name="Notifications" component={Notifications} />
//       <Stack.Screen name="PostDetails" component={PostDetails} />
//       <Stack.Screen name="Profiles" component={Profiles} />
//       <Stack.Screen name="login" component={Login} />
//       <Stack.Screen name="SignUp" component={SignUp} />
//     </Stack.Navigator>
//   );
// };

// export default SocialMediaNavigator;

import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

// Import social media screens
import Home from "../social-media/screens/Home";
import EditProfile from "../social-media/screens/EditProfile";
import NewPost from "../social-media/screens/newPost";
import Notifications from "../social-media/screens/Notifications";
import PostDetails from "../social-media/screens/PostDetails";
import Profiles from "../social-media/screens/Profiles";
import Login from "../social-media/screens/login";
import SignUp from "../social-media/screens/signUp";
import Welcome from "../social-media/screens/welcome";

const Stack = createStackNavigator();

const SocialMediaNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="SocialWelcome">
      <Stack.Screen name="SocialWelcome" component={Welcome} />
      <Stack.Screen name="SocialHome" component={Home} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="NewPost" component={NewPost} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="PostDetails" component={PostDetails} />
      <Stack.Screen name="Profiles" component={Profiles} />
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
    </Stack.Navigator>
  );
};


export default SocialMediaNavigator;