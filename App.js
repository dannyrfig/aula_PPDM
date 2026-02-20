import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ImageBackground} from 'react-native';

export default function App() {
  //estados da memoria
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();
  //email guarda texto,
  //


  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert("Preencha todos os campos")
    } else {
      Alert.alert("Bem vindo(a)" + email)
    }
  }
  return(
    <ImageBackground 
     source={require('./assets/splash-icon.png')}
     resizeMode="cover"
     style={styles.fundo}>
    <View style={styles.container}>
      <Text style = {styles.titulo}>ARÉA DE LOGIN</Text>
      <TextInput
      placeholder="Digite seu e-mail"
      style={styles.input}
      onChangeText={setEmail}
      keyboardType="email-address"

      />
      
      <TextInput
      placeholder="Digite sua senha"
      style={styles.input}
      secureTextEntry={true}
      onChangeText={setSenha}
     />

      <TouchableOpacity
      style={styles.botao}
      onPress={realizarLogin}>
      <Text style={styles.textoBotao}>Confirmar</Text>
      </TouchableOpacity>
              <Text style={styles.forgotPassword}>Esqueci minha senha</Text>

    </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container:{
    width: '70%',
    heigth: '50%',
    padding:40,
    borderRadius:20,
    backgroundColor:'#979eff'
  },
    fundo:{
      flex:1,
      justifyContent:'center',
      alignItems:'center',

    },
    forgotPassword:{
      fontWeight:'bold',
      paddingTop:10,
      color:'#09187b',
      textDecorationLine: 'underline',
      textAlign:'center',


    },
  titulo:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#01294a'
  },
  input:{
    backgroundColor: '#ffffff00',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom:20,
    padding:15,
    borderRadius: 6
  },
  botao:{
    backgroundColor: '#0009b6',
    padding: 15,
    borderRadius: 6,
    marginTop: 10

  },

  textoBotao:{
    textAlign: 'center',
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15


  }

})