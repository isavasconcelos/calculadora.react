import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';

export const SomaNumeros = () => {
  const [numero1, setNumero1] = useState(''); 
  const [numero2, setNumero2] = useState(''); 
  const [resultado, setResultado] = useState('');

  const calcularSoma = () => {
    const soma = parseFloat(numero1) + parseFloat(numero2);
    setResultado(soma.toString());
  };

  const calcularSubtracao = () => {
    const subtracao = parseFloat(numero1) - parseFloat(numero2);
    setResultado(subtracao.toString());
  };

  const calcularDivisao = () => {
    const divisao = parseFloat(numero1) / parseFloat(numero2);
    setResultado(divisao.toString());
  };

  const calcularmultiplicacao = () => {
    const multiplicacao = parseFloat(numero1) * parseFloat(numero2);
    setResultado(multiplicacao.toString());
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
        placeholderTextColor="#999"
      />
      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.botao} onPress={calcularSoma}>
        <Text style={styles.textoBotao}>SOMAR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={calcularSubtracao}>
        <Text style={styles.textoBotao}>SUBTRAIR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={calcularDivisao}>
        <Text style={styles.textoBotao}>DIVIDIR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={calcularmultiplicacao}>
        <Text style={styles.textoBotao}>MULTIPLICAR</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>Resultado: {resultado}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#FFD700',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '100%',
    color: '#FFD700',
  },
  botao: {
    backgroundColor: '#FFD700',
    paddingVertical: 10,
    borderRadius: 5,
    marginVertical: 5,
    width: '100%',
  },
  textoBotao: {
    color: '#000',
    textAlign: 'center',
    fontSize: 16,
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    color: '#FFD700',
    fontWeight: 'bold',
  },
});

export default SomaNumeros;
