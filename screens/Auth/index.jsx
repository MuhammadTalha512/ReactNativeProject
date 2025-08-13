import React from 'react'

import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Register from './Register'
import Login from './Login'

const stack = createNativeStackNavigator()

export default function index() {
  return (
 <stack.Navigator>
    <stack.Screen name='Register' component={Register} />
    <stack.Screen name='Login' component={Login} />
 </stack.Navigator>

)
}