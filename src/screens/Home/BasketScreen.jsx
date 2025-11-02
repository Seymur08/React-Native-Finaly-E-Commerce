import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icons } from "../../assets/icons";
import { useNavigation } from "@react-navigation/native";

import Basket from "../../components/HomePage/Basket.jsx";
import { DeleteBasket, GetAllBasket, UpdateBasket } from "../../api/productApi.js";

const BasketScreen = () => {

    const [basketProducts, setBasketProducts] = useState([]);

    const navigation = useNavigation();

    const [loading, setLoading] = useState(true);

    const BasketProduct = async () => {
        try {
            setLoading(true);
            const allbasket = await GetAllBasket();
            setBasketProducts(allbasket);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        BasketProduct();
    }, []);

    useEffect(() => {
        if (!loading && basketProducts.length === 0) {
            navigation.navigate("EmptyBasketScreen");
        }
    }, [basketProducts, loading]);

    const handleUpdateCount = async (basketItemId, newCount) => {
        try {
            setBasketProducts(prev =>
                prev.map(item =>
                    item.basketItemId === basketItemId
                        ? { ...item, count: newCount }
                        : item
                )
            );

            await UpdateBasket(basketItemId, newCount)
            await BasketProduct();

        } catch (error) {
            console.error("Basket count update error:", error);
        }
    };


    const handleDelete = async (basketItemId) => {
        try {

            const response = await DeleteBasket(basketItemId);

            if (!response.ok) {
                console.log("Failed to delete item from basket");
            }

            setBasketProducts(prevItems => prevItems.filter(item => item.id !== basketItemId));

            console.log("Item deleted successfully");
        } catch (error) {
            console.error(error);
        }
    }

    const total = basketProducts?.reduce(
        (sum, item) => sum + Number(item.total),
        0
    ).toFixed(2);

    return (
        <SafeAreaView className="flex-1 bg-white">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3">
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
                >
                    <Icons.Back />

                </TouchableOpacity>
                <Text className="text-lg font-semibold">Cart</Text>
                <View className="w-10" />
            </View>

            {/* Cart Items */}
            <ScrollView className="px-4 mt-2" showsVerticalScrollIndicator={false}>
                {basketProducts?.map((item) => (
                    <Basket
                        key={item.id}
                        item={item}
                        onUpdateCount={handleUpdateCount}
                        onDelete={handleDelete}
                    />
                ))}
            </ScrollView>


            {/* Footer */}
            <View className="px-6 py-4 border-t border-gray-100">
                <View className="flex-row justify-between mb-4">
                    <Text className="text-gray-700 font-semibold text-xl">Total</Text>
                    <Text className="text-black font-semibold text-lg">
                        {basketProducts[0]?.currency || 'USD'} {total}  </Text>
                </View>

                <TouchableOpacity
                    onPress={() => navigation.navigate("OrderSuccessScreen")}
                    className="bg-purple-500 py-4 rounded-full items-center">
                    <Text className="text-white font-semibold text-base">
                        Place Order
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

export default BasketScreen