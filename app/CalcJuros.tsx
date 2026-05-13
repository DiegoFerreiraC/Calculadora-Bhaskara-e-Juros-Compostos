import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, Keyboard } from 'react-native';

export default function App() {

  const [capital, setCapital] = useState('');
  const [taxa, setTaxa] = useState('');
  const [tempo, setTempo] = useState('');
  const [resultado, setResultado] = useState('');

  const calcularJuros = () => {

    const P = parseFloat(capital);
    const i = parseFloat(taxa) / 100;
    const t = parseFloat(tempo);

    if (isNaN(P) || isNaN(i) || isNaN(t)) {
      setResultado('Preencha todos os campos');
      return;
    }

    const montante = P * Math.pow(1 + i, t);
    
    setResultado(`Montante Final: R$ ${montante.toFixed(2)}`);
    Keyboard.dismiss();
  };

  return (
    <View>
      <Text>Calculadora de Juros</Text>
      
      <TextInput 
      placeholder="Capital Inicial (R$)"
      keyboardType="numeric"
      onChangeText={setCapital}
      value={capital} 
      />

      <TextInput
      placeholder="Taxa de Juros Mensal (%)"
      keyboardType="numeric"
      onChangeText={setTaxa}
      value={taxa}
      />

      <TextInput 
      placeholder="Tempo (Meses)"
      keyboardType="numeric"
      onChangeText={setTempo} 
      value={tempo} 
      />
      
      <TouchableOpacity onPress={calcularJuros}>
        <Text>Calcular</Text>
      </TouchableOpacity>

      <Text>{resultado}</Text>
    </View>
  );
}