import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import FastImage from 'react-native-fast-image';
import { getAllProducts } from "../../api/productApi";


export default function CategoriesScreen() {

    const [products, setProducts] = useState([]);

    const navigation = useNavigation();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const product = await getAllProducts()
                setProducts(product.products)
            } catch (error) {
                console.log("error all products", error)
            }
        }

        fetchProducts()
    }, []);

    return (
        <ScrollView
            className="flex-1 bg-white px-5"
            showsVerticalScrollIndicator={false}
        >
            {/* Back Button */}
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="bg-gray-200 w-12 h-12 rounded-full justify-center items-center mt-20"
            >
                <FastImage source={require('../../assets/icons/goback.png')}
                    style={{ width: 24, height: 24 }}
                    resizeMode={FastImage.resizeMode.contain} />
            </TouchableOpacity>

            {/* Title */}
            <Text
                className="text-2xl font-extrabold mt-7 mb-5"
            >
                Shop by Categories
            </Text>

            {/* Categories */}
            {products?.map((item) => (
                <TouchableOpacity
                    key={item._id}
                    activeOpacity={0.8}
                    className="flex-row items-center bg-gray-100 rounded-xl p-4 mb-4"
                    onPress={() => navigation.navigate('SelectedCategoriesScreen', { category: item.category })}
                >
                    <Image
                        source={{ uri: item.images[0] }}
                        style={{ width: 64, height: 64, borderRadius: 32 }}
                    />
                    <Text className="text-lg font-medium text-gray-800 ml-5">
                        {item.category}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}


