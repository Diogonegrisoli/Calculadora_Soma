import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import React, {useState} from 'react';
import Botao from './componentes/Botao';
import Entrada from './componentes/Numeros';

export default function App() {
  const [valor1, setValor1] = useState("");
  const [valor2, setValor2] = useState("");

  return (
    <View style={styles.container}>
      <Text style = {styles.textoGrande}>Calculadora de Soma</Text>
     <Entrada entrada1={valor1} entrada2={valor2} setEntrada1={setValor1} setEntrada2={setValor2}></Entrada>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoGrande: {
    fontSize: 24,
  }
});
