import React from 'react';
import Navigators from './src/navigators';
import { ClerkLoaded, ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from './src/cache'
import { LogBox } from 'react-native';

// Ignoring specific logs
LogBox.ignoreLogs([
  'Warning: TRenderEngineProvider',
  'Warning: MemoizedTNodeRenderer',
  'Warning: TNodeChildrenRenderer'
]);


const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!publishableKey) {
  throw new Error('Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to your .env file')
}
export default () => 
  <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
    <ClerkLoaded>
      <Navigators/>
    </ClerkLoaded>
  </ClerkProvider>;