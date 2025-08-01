import { StyleSheet, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabTwoScreen() {
  const [texto, atualizaTexto] = useState('');
  const [email, atualizaEmail] = useState('');
  const [telefone, atualizaTelefone] = useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba dois</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
      style={{ 
        width: 100, 
        height: 100 
      }}
        source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Mv0Ymkwg0k8mQE5i-o5QSO0VJd1aHmADKw&s'}}
      />
      <TextInput 
      style={{fontSize: 30}}
      value={texto}  
      onChangeText={atualizaTexto}
      placeholder='Digite seu texto aqui:'
      />
      <TextInput 
      style={{fontSize: 30}}
      value={telefone}
      onChangeText={atualizaTelefone}
      inputMode='numeric'
      placeholder='Digite seu telefone aqui:'
      />
      <TextInput 
      style={{fontSize: 30}}
      value={email}
      onChangeText={atualizaEmail}
      inputMode='email'
      placeholder='Digite seu email aqui:'
      />
      <Button 
      title='ENVIAR'
      onPress={() => {alert (texto + ' ' + telefone) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
