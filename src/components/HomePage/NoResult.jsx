import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Search, X } from "lucide-react-native";
import notfound from '../../assets/images/notfound.png'

const NoResult = () => {
    return (
        <SafeAreaView className="flex-1 bg-white px-2">
            {/* Empty State */}
            <View className="flex-1 mt-[40%] items-center px-10">
                <Image
                    source={notfound}
                    className="w-28 h-28 mb-6"
                    resizeMode="contain"
                />
                <Text className="text-center text-gray-800 text-lg font-medium mb-2">
                    Sorry, we couldn't find any matching result for your Search.
                </Text>

                <TouchableOpacity className="mt-6 bg-violet-500 px-8 py-3 rounded-full">
                    <Text className="text-white text-base font-semibold">
                        Explore Products
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

export default NoResult

