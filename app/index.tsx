import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View>
      
      <Text>
        Calculadora
      </Text>

      <TouchableOpacity onPress={() => router.push("/CalcBhaskara")}>
        <Text>Calcular Bhaskara</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/CalcJuros")}>
        <Text>Calcular Juros Compostos</Text>
      </TouchableOpacity>

    </View>
  );
}