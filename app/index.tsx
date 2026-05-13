import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gray-100 items-center justify-center px-6">
      <Text className="text-3xl font-bold text-gray-800 mb-10">
        Calculadora
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/CalcBhaskara")}
        className="w-full bg-white py-4 rounded-xl mb-4 items-center shadow-sm"
      >
        <Text className="text-gray-700 font-semibold text-base">
          Calcular Bhaskara
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/CalcJuros")}
        className="w-full bg-white py-4 rounded-xl items-center shadow-sm"
      >
        <Text className="text-gray-700 font-semibold text-base">
          Calcular Juros Compostos
        </Text>
      </TouchableOpacity>
    </View>
  );
}