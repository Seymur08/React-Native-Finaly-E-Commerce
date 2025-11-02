import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { DeleteFavorites, getAllFavorites } from '../api/productApi';
import FastImage from 'react-native-fast-image';
import { Icons } from '../assets/icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

const FavouritesScreen = () => {
    const [favourites, setFavourites] = useState([]);

    useFocusEffect(
        useCallback(() => {
            const fetchProducts = async () => {
                try {
                    const allproducts = await getAllFavorites();
                    setFavourites(allproducts);
                } catch (error) {
                    console.log("Error fetching products:", error);
                }
            };
            fetchProducts();
        }, [])
    );

    const SelectedDelete = async (productId) => {

        try {
            await DeleteFavorites(productId);
            setFavourites(p => p.filter(item => item.id !== productId));
        } catch (error) {
            console.log("Favourites Delete unSuccessful:", error);
        }
    }

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Text className="text-center font-bold text-lg mt-6">
                My Favourites ({favourites.length})
            </Text>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                <View className="flex-row flex-wrap justify-between px-4 mt-4">
                    {favourites?.map((item) => (
                        <View
                            key={item.id}
                            className="w-[48%] bg-gray-50 rounded-2xl mb-4 p-2 shadow-sm"
                        >
                            <View className="relative">
                                <FastImage
                                    source={{ uri: item.image }}
                                    style={{ height: 160, marginBottom: 8, borderRadius: 5 }}
                                    resizeMode={FastImage.resizeMode.cover}
                                />
                                <TouchableOpacity
                                    onPress={() => SelectedDelete(item.id)}
                                    className="absolute top-2 right-2">
                                    <Icons.Heart fill="#e32412" />
                                </TouchableOpacity>
                            </View>

                            <Text className="text-base font-semibold mt-2" numberOfLines={1}>
                                {item.title}
                            </Text>
                            <Text className="font-bold text-black mt-1">{item.price}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>

    )
}

export default FavouritesScreen

