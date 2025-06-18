// components/FormularioConta.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

export default function FormularioConta() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState(0);
  const [limite, setLimite] = useState(200);
  const [estudante, setEstudante] = useState(false);
  const [error, setError] = useState('');

  const sexos = [
    { sexoNome: 'Masculino', valor: 1 },
    { sexoNome: 'Feminino', valor: 2 },
  ];

  useEffect(() => {
    async function carregarDadosSalvos() {
      const dados = await AsyncStorage.getItem('conta');
      if (dados) {
        const conta = JSON.parse(dados);
        setNome(conta.nome);
        setIdade(conta.idade);
        setSexo(conta.sexo);
        setLimite(conta.limite);
        setEstudante(conta.estudante);
      }
    }
    carregarDadosSalvos();
  }, []);

  const limparCampos = () => {
    setNome('');
    setIdade('');
    setSexo(0);
    setLimite(200);
    setEstudante(false);
    setError('');
  };

  const validar = () => {
    if (nome.trim().length < 3) {
      setError('O nome deve ter pelo menos 3 letras.');
      return false;
    }
    const idadeNum = parseInt(idade);
    if (isNaN(idadeNum) || idadeNum < 18 || idadeNum > 100) {
      setError('Idade deve estar entre 18 e 100.');
      return false;
    }
    setError('');
    return true;
  };

  const enviarDados = async () => {
    if (!validar()) return;

    const dados = {
      nome,
      idade,
      sexo,
      limite,
      estudante,
    };

    await AsyncStorage.setItem('conta', JSON.stringify(dados));

    Alert.alert(
      'Conta aberta com sucesso!',
      `Nome: ${nome}\nIdade: ${idade}\nSexo: ${sexos[sexo].sexoNome}\nLimite: R$ ${limite.toFixed(2)}\nEstudante: ${estudante ? 'Ativo' : 'Inativo'}`
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, isDarkMode && { backgroundColor: '#111' }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.bancoLogo, isDarkMode && { color: '#fff' }]}>Banco React</Text>

        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Idade:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua idade"
          keyboardType="numeric"
          value={idade}
          onChangeText={setIdade}
        />

        <Text style={styles.label}>Sexo:</Text>
        <Picker
          selectedValue={sexo}
          onValueChange={setSexo}
          style={styles.picker}
        >
          {sexos.map((item, index) => (
            <Picker.Item key={index} label={item.sexoNome} value={index} />
          ))}
        </Picker>

        <Text style={styles.label}>Seu Limite: R$ {limite.toFixed(0)}</Text>
        <Slider
          minimumValue={250}
          maximumValue={4000}
          step={50}
          value={limite}
          onValueChange={setLimite}
          minimumTrackTintColor="#cf0000"
        />

        <View style={styles.switchArea}>
          <Text style={styles.label}>Estudante:</Text>
          <Switch
            value={estudante}
            onValueChange={setEstudante}
            trackColor={{ true: '#00c300' }}
          />
        </View>

        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <TouchableOpacity style={styles.botao} onPress={enviarDados}>
          <Text style={styles.botaoTexto}>Abrir Conta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, { backgroundColor: '#777' }]} onPress={limparCampos}>
          <Text style={styles.botaoTexto}>Limpar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  scroll: {
    paddingBottom: 60,
  },
  bancoLogo: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    backgroundColor: '#eee',
    marginTop: 5,
  },
  picker: {
    backgroundColor: '#eee',
    marginTop: 5,
  },
  switchArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  botao: {
    backgroundColor: '#000',
    borderRadius: 25,
    padding: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});
