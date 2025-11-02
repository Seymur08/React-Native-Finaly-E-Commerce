import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import goback from '../../assets/icons/goback.png'
import FastImage from 'react-native-fast-image';
import api from "../../utils/axios";
import { Icons } from "../../assets/icons";
import { GetCategory } from "../../api/productApi";


const SelectedCategoriesScreen = ({ route }) => {

    const { category } = route.params;

    const [selectedProducts, setSelectedProducts] = useState([]);

    const navigation = useNavigation();

    useEffect(() => {

        const fetchdata = async () => {
            try {
                const res = await GetCategory(category)
                setSelectedProducts(res)
            } catch (error) {
                console.log("Error fetching products:", error);
            }
        }

        fetchdata();
    }, [category]);


    return (
        <View className="flex-1 bg-white px-5 pt-10">
            {/* Geri düyməsi */}
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="bg-gray-100 w-12 h-12 rounded-full justify-center items-center mt-10"
            >
                <Icons.Back />
            </TouchableOpacity>

            {/* Başlıq */}
            <Text className="text-2xl font-bold mt-6 mb-4">{category} ({selectedProducts.length})</Text>

            {/* Məhsullar (map ilə) */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
            >
                <View className="flex-row flex-wrap justify-between">
                    {selectedProducts?.map((item) => (
                        <TouchableOpacity
                            key={item._id}
                            activeOpacity={0.8}
                            className="bg-gray-50 rounded-2xl mb-5 w-[47%]"
                            onPress={() => navigation.navigate('ProductDetailScreen', { id: item._id })}
                        >
                            <View className="relative w-full h-44 rounded-t-2xl overflow-hidden">
                                <Image
                                    source={{ uri: item.images[0] }}
                                    className="w-full h-48 rounded-lg"
                                    resizeMode="cover"
                                />
                                <TouchableOpacity className="absolute top-2 right-2  w-8 h-8  justify-center items-center">
                                    <Image
                                        source={require('../../assets/icons/like.png')}
                                        className="w-10 h-10"
                                        resizeMode="cover"
                                    />
                                </TouchableOpacity>
                            </View>

                            <View className="px-3 py-2">
                                <Text
                                    className="text-[15px] font-medium text-gray-800"
                                    numberOfLines={1}
                                >
                                    {item.title}
                                </Text>

                                <View className="flex-row items-center mt-1 mb-2">
                                    <Text className="text-[15px] font-bold text-black">
                                        {item.price}
                                    </Text>
                                    {item.oldPrice && (
                                        <Text className="text-[13px] text-gray-400 line-through ml-2">
                                            {item.oldPrice}
                                        </Text>
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

export default SelectedCategoriesScreen