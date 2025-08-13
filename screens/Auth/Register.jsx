import React, { useState } from 'react';
import { View, StyleSheet, Button } from 'react-native';
import { Card, Text, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import icon from 'react-native-vector-icons/MaterialCommunityIcons';



import axios from 'axios'

const initiallState = { firstName: '', lastName: '', email: '', password: '' };

const Register = ({}) => {
  const [state, setState] = useState(initiallState);
  const [isProcessing, setIsProcessing] = useState(initiallState);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);

  const navigation = useNavigation()

  const handleChange = (name, value) => setState(s => ({ ...s, [name]: value }));

  const handleRegister = () => {
    let { firstName, lastName, email, password } = state;

    firstName = firstName.trim();
    lastName = lastName.trim();
    email = email.trim();

    const fullName = (firstName + ' ' + lastName).trim();
    const formData = { firstName, lastName, fullName, email, password };

    console.log('formData', formData);

    axios.post("https://server.vercel.vercel.com", formData)
    .then(({status, data})=>{

    })
    .catch(error =>{

    })
    .finally(()=>{
      setIsProcessing(false)
    })

  };

  return (
    <View style={styles.flexcontainer}>
      <Card style={{padding: 16}}>

      <Text variant="headlineLarge" style={{ textAlign: 'center', marginBottom: 24 }}>
        Register
      </Text>

      <TextInput
        label="First Name"
        mode="outlined"
        style={{ marginBottom: 16 }}
        right={<TextInput.Icon icon="account-outline" />}
        onChangeText={value => handleChange('firstName', value)}
      />

      <TextInput
        label="Last Name"
        mode="outlined"
        style={{ marginBottom: 16 }}
        right={<TextInput.Icon icon="account-outline" />}
        onChangeText={value => handleChange('lastName', value)}
      />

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

      <Button title="Register" loading={isProcessing} onPress={handleRegister} />
     <View style={{marginTop: 24, display: 'flex', flexDirection: "row", justifyContent: 'center'}}>
      <Text>Already a user?</Text>
      <Text style={{textDecorationLine: "underline", marginLeft: 12, color: "#1d3557"}} onPress={() => {navigation.navigate("login")}}>Login</Text>
     </View>
    
    
    </Card>
    
    </View>
  );
};

export default Register;

const styles = StyleSheet.create({
  flexcontainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
});
