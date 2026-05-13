import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Keyboard } from "react-native";

export default function CalcBhaskara() {
  
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState("");

  const calcBhaskara = () => {
    const nA = parseFloat(a);
    const nB = parseFloat(b);
    const nC = parseFloat(c);

    if (isNaN(nA) || isNaN(nB) || isNaN(nC) || nA === 0) {
      setResult("Por favor, insira valores válidos. 'a' não pode ser zero.");
      return;
    }

    const delta = nB * nB - 4 * nA * nC;

    if (delta < 0) {
      setResult(`Delta = ${delta.toFixed(2)} | Não existem raízes reais.`);
    } else {
      const x1 = (-nB + Math.sqrt(delta)) / (2 * nA);
      const x2 = (-nB - Math.sqrt(delta)) / (2 * nA);

      setResult(`x1 = ${x1.toFixed(2)}\nx2 = ${x2.toFixed(2)}`);
    }

    Keyboard.dismiss();
  };

  return (
    <View className="flex-1 bg-gray-100 px-6 justify-center">
      <Text className="text-2xl font-bold text-gray-800 text-center mb-6">
        Bhaskara
      </Text>

      <View className="bg-white p-5 rounded-xl shadow-sm gap-3">
        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Valor de a"
          keyboardType="numeric"
          value={a}
          onChangeText={setA}
        />

        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Valor de b"
          keyboardType="numeric"
          value={b}
          onChangeText={setB}
        />

        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Valor de c"
          keyboardType="numeric"
          value={c}
          onChangeText={setC}
        />

        <TouchableOpacity
          onPress={calcBhaskara}
          className="bg-gray-800 py-3 rounded-lg items-center mt-2"
        >
          <Text className="text-white font-semibold">Calcular</Text>
        </TouchableOpacity>
      </View>

      {result !== "" && (
        <View className="mt-6 bg-white p-4 rounded-xl shadow-sm">
          <Text className="text-center text-gray-700 font-semibold">
            {result}
          </Text>
        </View>
      )}
    </View>
  );
}