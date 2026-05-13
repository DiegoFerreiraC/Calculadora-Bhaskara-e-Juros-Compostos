import { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity } from 'react-native';


export default function App(){

    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [c, setC] = useState("");
    const [result, setResult] = useState("")

    const calcBhaskara = () => {

    const nA = parseFloat(a);
    const nB = parseFloat(b);
    const nC = parseFloat(c);

    if ( isNaN(nA) || isNaN(nB) || isNaN(nC) || nA === 0) {
      alert("Por favor, insira valores válidos. 'a' não pode ser zero.");
      return;
    }

    const delta = (nB * nB) - (4 * nA * nC);

    if (delta < 0) {

      setResult(`Delta = ${delta.toFixed(2)} Não existem raízes reais.`);

    } else {
      const x1 = (-nB + Math.sqrt(delta)) / (2 * nA);
      const x2 = (-nB - Math.sqrt(delta)) / (2 * nA);
      
      setResult(`x1 = ${x1.toFixed(2)} \n X2= ${x2.toFixed(2)}`); 
    }
  };
  return(

    <View>
        <TextInput
          placeholder="Valor de a"
          keyboardType="numeric"
          value={a}
          onChangeText={setA}
        />
        <TextInput
          placeholder="Valor de b"
          keyboardType="numeric"
          value={b}
          onChangeText={setB}
        />
        <TextInput
          placeholder="Valor de c"
          keyboardType="numeric"
          value={c}
          onChangeText={setC}
        />

          <TouchableOpacity onPress={calcBhaskara}>
            <Text>CALCULAR</Text>
          </TouchableOpacity>

          <View>
            <Text>{result}</Text>
          </View>
        
      </View>
  )

}