import { Text, View ,Button ,TextInput, Switch} from "react-native";
import { useState,useEffect } from "react";
import * as Clipboard from 'expo-clipboard';

export default function Index() {
  const [length,setlength] = useState('8')
  const [password,setPassword] = useState('')

  const [useUppercase,setUseUpperCase] = useState(true)
  const [useChar,setUseChar] = useState(true)
  const [useNumber,setUseNumber] = useState(true)
  
  useEffect(()=>{
    generatePass()
  },[length,useNumber,useUppercase,useChar])

  const copyToClipboard = async () => {
    if (password) {
      await Clipboard.setStringAsync(password);
      //alert('Password copied!');
    }
  };

  const generatePass = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if(useUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(useChar) chars += "!@#$%^&*()"
    if(useNumber) chars += "0123456789"

    let pass = ''
    const charlength = Number(length)

    for (let i = 0; i < charlength; i++) {
      const random = Math.floor(Math.random() * chars.length)
      pass += chars[random]      
    }

    setPassword(pass)
  }

  return (
    <View style={{
      flex:1,
      justifyContent:'center',
      alignItems:'center',
      backgroundColor:'#0f172a',
      padding:20
    }}>

      <View style={{
        width:'100%',
        backgroundColor:'#1e293b',
        padding:20,
        borderRadius:15
      }}>

        <Text style={{
          fontSize:24,
          fontWeight:'bold',
          color:'#fff',
          textAlign:'center',
          marginBottom:20
        }}>
          🔐 Password Maker
        </Text>

        <Text style={{color:'#fff', marginBottom:5}}>Password Length</Text>

        <TextInput
          value={length}
          onChangeText={setlength}
          keyboardType="numeric"
          style={{
            backgroundColor:'#334155',
            color:'#fff',
            padding:10,
            borderRadius:8,
            marginBottom:15
          }}
        />

        {/* Switch Row */}
        <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:10}}>
          <Text style={{color:'#fff'}}>Include Numbers</Text>
          <Switch value={useNumber} onValueChange={setUseNumber}/>
        </View>

        <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:10}}>
          <Text style={{color:'#fff'}}>Include Symbols</Text>
          <Switch value={useChar} onValueChange={setUseChar}/>
        </View>

        <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:20}}>
          <Text style={{color:'#fff'}}>Include Uppercase</Text>
          <Switch value={useUppercase} onValueChange={setUseUpperCase}/>
        </View>

        <Button title="Generate Password" onPress={generatePass} />

        <View style={{
          marginTop:20,
          padding:15,
          backgroundColor:'#334155',
          borderRadius:10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Text style={{color:'#fff', flex: 1, textAlign: 'center'}}>
            {password}
          </Text>
          {password ? <Button title="Copy" onPress={copyToClipboard} color="#475569" /> : null}
        </View>

      </View>
    </View>
  );
}