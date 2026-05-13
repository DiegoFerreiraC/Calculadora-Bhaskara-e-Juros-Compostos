import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Keyboard } from "react-native";

export default function CalcJuros() {
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularJuros = () => {
    const P = parseFloat(capital);
    const i = parseFloat(taxa) / 100;
    const t = parseFloat(tempo);

    if (isNaN(P) || isNaN(i) || isNaN(t)) {
      setResultado("Preencha todos os campos");
      return;
    }

    const montante = P * Math.pow(1 + i, t);

    setResultado(`Montante Final: R$ ${montante.toFixed(2)}`);
    Keyboard.dismiss();
  };

  return (
    <View className="flex-1 bg-gray-100 px-6 justify-center">
      <Text className="text-2xl font-bold text-gray-800 text-center mb-6">
        Juros Compostos
      </Text>

      <View className="bg-white p-5 rounded-xl shadow-sm gap-3">
        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Capital Inicial (R$)"
          keyboardType="numeric"
          onChangeText={setCapital}
          value={capital}
        />

        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Taxa de Juros Mensal (%)"
          keyboardType="numeric"
          onChangeText={setTaxa}
          value={taxa}
        />

        <TextInput
          className="border border-gray-200 rounded-lg px-4 py-3 text-gray-700"
          placeholder="Tempo (Meses)"
          keyboardType="numeric"
          onChangeText={setTempo}
          value={tempo}
        />

        <TouchableOpacity
          onPress={calcularJuros}
          className="bg-gray-800 py-3 rounded-lg items-center mt-2"
        >
          <Text className="text-white font-semibold">Calcular</Text>
        </TouchableOpacity>
      </View>

      {resultado !== "" && (
        <View className="mt-6 bg-white p-4 rounded-xl shadow-sm">
          <Text className="text-center text-gray-700 font-semibold">
            {resultado}
          </Text>
        </View>
      )}
    </View>
  );
}