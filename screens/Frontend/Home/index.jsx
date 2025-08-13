import React from 'react'
import { View, Text, StyleSheet, Button } from 'react-native'

export default function index({navigation}) {

  return (

    <View style={styles.flexcontainer}>
      <Text>Home page</Text>
      <Button title='Go to About' onPress={()=>{navigation.navigate("About")}} />
      <Button title='Go to Contact' onPress={()=>{navigation.navigate("Contact")}} />
      <Button title='Go to Register' onPress={()=>{navigation.navigate('Register')}} />
      <Button title='Go to Login' onPress={()=>{navigation.navigate('Login')}} />
    </View>
  )
}

const styles = StyleSheet.create({
  flexcontainer:{
    flex: 1,
    color:"black",
    alignItems: "center",
    justifyContent:"center",
  }
})