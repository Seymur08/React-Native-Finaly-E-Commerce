import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from 'react-native-safe-area-context'
import successful from '../../assets/images/successful.png'

const OrderSuccessScreen = () => {
    const navigation = useNavigation();

    return (

        <SafeAreaView className="flex-1 bg-white">
            {/* Purple section */}
            <View className="flex-1 bg-[#9C6EF7] items-center justify-center pt-20 pb-0">
                <Image
                    source={successful}
                    className="w-64 h-64"
                    resizeMode="contain"
                />
            </View>

            {/* White section */}
            <View className="bg-white rounded-t-3xl items-center pt-10 pb-12 px-6 -mt-10">
                <Text className="text-2xl font-bold text-black text-center">
                    Order Placed{"\n"}Successfully
                </Text>
                <Text className="text-gray-500 text-center mt-3">
                    You will receive an email confirmation
                </Text>

                <TouchableOpacity
                    onPress={() => navigation.navigate("HomeScreen")}
                    className="bg-[#9C6EF7] rounded-full px-8 py-4 mt-8 w-4/5"
                >
                    <Text className="text-white text-center text-base font-semibold">
                        Return to Homepage
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>

    );
}

export default OrderSuccessScreen