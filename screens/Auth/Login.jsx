import React, { useState } from 'react';
import { View, StyleSheet, Button } from 'react-native';
import { Card, Text, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import icon from 'react-native-vector-icons/MaterialCommunityIcons';



import axios from 'axios'

const initiallState = {  email: '', password: '' };

const Login = ({}) => {
  const [state, setState] = useState(initiallState);
  const [isProcessing, setIsProcessing] = useState(initiallState);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);

  const navigation = useNavigation()

  const handleChange = (name, value) => setState(s => ({ ...s, [name]: value }));

  const handleLogin = () => {
    let {  email, password } = state;

    email = email.trim();

    const formData = {  email, password };

    console.log('formData', formData);

    // axios.post("https://server.vercel.vercel.com", formData)
    // .then(({status, data})=>{

    // })
    // .catch(error =>{

    // })
    // .finally(()=>{
    //   setIsProcessing(false)
    // })

  };

  return (
    <View style={styles.flexcontainer}>
      <Card style={{padding: 16}}>

      <Text variant="headlineLarge" style={{ textAlign: 'center', marginBottom: 24 }}>
        Login
      </Text>


      <TextInput
        label="Email"
        mode="outlined"
        style={{ marginBottom: 16 }}
        right={<TextInput.Icon icon="email-outline" />}
        onChangeText={value => handleChange('email', value)}
      />

      <TextInput
        label="Password"
        mode="outlined"
        style={{ marginBottom: 16 }}
        right={
          <TextInput.Icon
            icon={isPasswordHidden ? 'eye-outline' : 'eye-off-outline'}
            onPress={() => setIsPasswordHidden(p => !p)}
          />
        }
        secureTextEntry={isPasswordHidden}
        onChangeText={value => handleChange('password', value)}
      />

      <Button title="Login" loading={isProcessing} onPress={handleLogin} />
     <View style={{marginTop: 24, display: 'flex', flexDirection: "row", justifyContent: 'center'}}>
      <Text>have no account?</Text>
      <Text style={{textDecorationLine: "underline", marginLeft: 12, color: "#1d3557"}} onPress={() => {navigation.navigate("register")}}>Register</Text>
     </View>
    
    
    </Card>
    
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  flexcontainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
});
