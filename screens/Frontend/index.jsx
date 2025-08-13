import React from 'react'
import { View, Text } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './Home/index'
import About from './About/index'
import Contact from './contact/index'
import Register from '../Auth/Register'
import Login from '../Auth/Login'

const stack = createNativeStackNavigator()

export default function index() {
  return (
  <stack.Navigator>
    <stack.Screen name='Home' component={Home} />
    <stack.Screen name='About' component={About} />
    <stack.Screen name='Contact' component={Contact} />
    <stack.Screen name='Register' component={Register} />
    <stack.Screen name='Login' component={Login} />
  </stack.Navigator>  

)
}