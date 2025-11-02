import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import ParcelImage from '../../assets/images/parcel.png';
import api from "../../utils/axios";
import { getToken } from "../../utils/store";
import { GetAllBasket } from "../../api/productApi";
import { Icons } from "../../assets/icons";


const EmptyBasketScreen = () => {

    const navigation = useNavigation();

    const fetchbasket = async () => {

        try {
            const products = await GetAllBasket();
            if (products.length > 0) {
                navigation.replace("BasketScreen");
            }
            else if (products.length === 0) {
                navigation.replace("HomeScreen");
            }
        } catch (error) {
            console.log("Error fetching products:", error);

        }
    }

    return (
        <SafeAreaView className="flex-1 bg-white">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3">
                <TouchableOpacity
                    onPress={() => fetchbasket()}
                    className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
                >
                    <Icons.Back />
                </TouchableOpacity>

                <View className="w-10" />
            </View>

            {/* Empty State */}
            <View className="flex-1 justify-center items-center px-6">
                <Image
                    source={ParcelImage}
                    className="w-32 h-32 mb-6"
                />
                <Text className="text-xl font-semibold text-gray-800 mb-6">
                    Your Cart is Empty
                </Text>

                <TouchableOpacity
                    onPress={() => navigation.navigate("Categories")}
                    className="bg-purple-500 px-8 py-4 rounded-full"
                >
                    <Text className="text-white text-base font-semibold">
                        Explore Categories
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

export default EmptyBasketScreen