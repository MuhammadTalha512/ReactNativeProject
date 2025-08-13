import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import Frontend from './screens/Frontend'
export default function App() {
  return (
   <NavigationContainer>
    <Frontend />
    {/* <Auth /> */}
   </NavigationContainer>   
  )
}