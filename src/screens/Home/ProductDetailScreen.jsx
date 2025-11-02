import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icons } from '../../assets/icons/index.js'
import SimilarProduct from '../../components/HomePage/SimilarProduct.jsx'
import api from "../../utils/axios";
import { getToken } from "../../utils/store.js";
import { AddBasket, GetProductDetails, GetSimilarById } from "../../api/productApi.js";

const ProductDetailScreen = ({ route }) => {

    const { id } = route.params;
    const [quantity, setQuantity] = useState(1);

    const [detailsProducts, setDetailsProducts] = useState();
    const [similarProducts, setSimilarProducts] = useState([]);

    const navigation = useNavigation();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await GetProductDetails(id);
                setDetailsProducts(data);
                const similar = await GetSimilarById(id);
                setSimilarProducts(similar);
            } catch (error) {
                console.log(error);
            }
        };
        fetchProducts();
    }, [id]);


    // similar
    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const data = await GetSimilarById(id);
                setSimilarProducts(data)
            } catch (error) {
                console.log("product is not similar", error)
            }

        };

        fetchProducts();

    }, []);

    const addToBasket = async (productId, count) => {

        try {
            const res = await AddBasket(productId, count)
            console.log('Added to basket:', res);
            navigation.navigate("BasketScreen")
        } catch (error) {
            console.log('Error adding to basket:', error);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView>
                <View className="flex-row justify-between items-center px-4 mt-3   w-full h-[50px]">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="w-12 h-12 p-2 items-center justify-center bg-gray-100 rounded-full">
                        <Icons.Back />
                    </TouchableOpacity>

                    <TouchableOpacity className="w-12 h-12 p-2 items-center justify-center bg-gray-100 rounded-full">
                        <Icons.Heart />
                    </TouchableOpacity>
                </View>

                {/* Images */}
                <View className="h-[350px] ">
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        className="w-full rounded-2xl bg-gray-100"

                    >
                        {detailsProducts?.images.map((img, index) => (
                            <Image
                                key={index}
                                source={{ uri: img }}
                                className="w-[330px] rounded-2xl mx-4"
                                resizeMode="cover"

                            />
                        ))}

                    </ScrollView>
                </View>

                {/* Product Info */}
                <View className="px-5 mt-4">
                    <Text className="text-lg font-semibold">{detailsProducts?.title}</Text>
                    <Text className="text-violet-500 text-lg font-bold mt-1">{detailsProducts?.price}</Text>

                    <View className="flex-row items-center justify-between bg-gray-100 rounded-full mt-4 px-4 py-3">
                        <Text className="text-gray-600 text-base">Quantity</Text>
                        <View className="flex-row items-center space-x-4 ">
                            <TouchableOpacity
                                onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                                className="w-8 h-8 rounded-full bg-violet-500 items-center justify-center mr-5"
                            >
                                <Icons.Negative />

                            </TouchableOpacity>
                            <Text className="text-base font-semibold">{quantity}</Text>
                            <TouchableOpacity
                                onPress={() => setQuantity(quantity + 1)}
                                className="w-8 h-8 rounded-full bg-violet-500 items-center justify-center ml-5"
                            >
                                <Icons.Pozitive />
                            </TouchableOpacity>
                        </View>
                    </View>


                    <Text className="text-gray-500 text-[15px] leading-6 mt-4">{detailsProducts?.description}</Text>

                    <View className="mt-6">
                        <Text className="text-lg font-semibold">Shipping & Returns</Text>
                        <Text className="text-gray-500 mt-1">
                            Free standard shipping and free 60-day returns
                        </Text>
                    </View>

                    <View >
                        <FlatList
                            data={similarProducts}
                            numColumns={2}
                            columnWrapperStyle={{ justifyContent: 'space-between' }}
                            keyExtractor={(item, index) => item._id || item.id || index.toString()}
                            renderItem={({ item }) => (
                                <SimilarProduct item={item} />
                            )}
                            showsVerticalScrollIndicator={false}
                            scrollEnabled={false}
                        />
                    </View>

                </View>
            </ScrollView>

            {/* Add to Bag */}
            <View className="absolute bottom-0 left-0 right-0 bg-white p-3">
                <TouchableOpacity className="bg-violet-500 rounded-full flex-row justify-between items-center px-5 py-4"
                    onPress={() => addToBasket(detailsProducts?._id, quantity)}>
                    <Text className="text-white font-semibold text-lg">${detailsProducts?.price * quantity}</Text>
                    <Text className="text-white font-semibold text-lg">Add to Bag</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}


export default ProductDetailScreen