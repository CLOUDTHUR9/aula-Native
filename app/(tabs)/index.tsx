import { StyleSheet, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
    const [nome, atualizaNome] = useState('');
    const [sobrenome, atualizaSobrenome] = useState('');
    const [cpf, atualizaCpf] = useState('');
    const [telefone, atualizaTelefone] = useState('');
    const [email, atualizaEmail] = useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba um</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
      source={require('@/assets/images/telefone.jpg')}
      />
      <TextInput 
            style={{fontSize: 30}}
            value={nome}  
            onChangeText={atualizaNome}
            placeholder='Digite seu Nome aqui:'
            />
            <TextInput 
            style={{fontSize: 30}}
            value={sobrenome}
            onChangeText={atualizaSobrenome}
            placeholder='Digite seu sobrenome aqui:'
            />
            <TextInput 
            style={{fontSize: 30}}
            value={cpf}
            onChangeText={atualizaCpf}
            inputMode='numeric'
            placeholder='Digite seu cpf aqui:'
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
            onPress={() => {alert (nome + ' ' + sobrenome + ' ' + cpf + ' ' + telefone + ' ' + email) }}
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
