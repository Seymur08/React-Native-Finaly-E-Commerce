import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Icons } from "../../assets/icons";
import FastImage from "react-native-fast-image";

const SimilarProduct = ({ item }) => {
    const navigation = useNavigation();

    if (!item) return null;

    return (
        <View className="bg-gray-100 rounded-2xl mt-5 w-[47%] " style={{ height: 280 }}
        >
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate('ProductDetailScreen', { id: item._id })}
            >
                <View className="relative w-full h-44 rounded-t-2xl overflow-hidden">

                    <FastImage
                        source={{ uri: item?.images?.[0] || item.image }}
                        style={{ height: 150, marginBottom: 4, borderRadius: 5 }}
                        resizeMode={FastImage.resizeMode.cover}
                    />

                    <TouchableOpacity className="absolute top-2 right-2 w-8 h-8 justify-center items-center">
                        <Icons.Heart />
                    </TouchableOpacity>
                </View>

                <View className="px-3 py-2">
                    <Text className="text-[15px] font-medium text-gray-800" numberOfLines={1}>
                        {item.title}
                    </Text>
                    <View className="flex-row items-center mt-1 mb-2">
                        <Text className="text-[15px] font-bold text-black">
                            {item.price} $
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
};

export default SimilarProduct;
