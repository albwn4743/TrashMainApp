import React from "react";
import {
  NavigationContainer,
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SignedIn, SignedOut } from "@clerk/clerk-expo";

import { Auth, SplashScreen, WelcomeScreen, Home, Profile, EducationalContent, Checkout, ChatWithAgent, AiChatBot } from "../screens";
import { StyleSheet } from "react-native";
import { Display } from "../utils";
import SocialMediaRoot from '../social-media/SocialMediaRoot';

const Stack = createStackNavigator();

// Separate navigator components for signed in and signed out states
const SignedOutNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Auth" component={Auth} />
  </Stack.Navigator>
);

const SignedInNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="EducationalContent" component={EducationalContent} />
    <Stack.Screen name="SocialMedia" component={SocialMediaRoot} />
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Profile" component={Profile} />
    <Stack.Screen name="Checkout" component={Checkout} />
    <Stack.Screen name="ChatWithAgent" component={ChatWithAgent} />
    <Stack.Screen name="AiChatBot" component={AiChatBot} />
  </Stack.Navigator>
);

const Navigators = () => {
  // Completely removed the navigationRef and route tracking for now
  // We can add it back once the basic navigation is working
  
  return (
    <NavigationContainer>
      <SignedOut>
        <SignedOutNavigator />
      </SignedOut>

      <SignedIn>
        <SignedInNavigator />
      </SignedIn>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#FFE5E5",
    borderRadius: 16,
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    height: Display.setHeight(6),
    marginHorizontal: 25,
  },
  tabLabel: {
    fontSize: 7,
    marginBottom: 0,
  },
});

export default Navigators;