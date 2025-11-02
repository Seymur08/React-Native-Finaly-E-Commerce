import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Icons } from "../../assets/icons/index.js";

const BasketItem = ({ item, onUpdateCount, onDelete }) => {
    return (
        <View
            key={item.id}
            className="flex-row items-center bg-gray-100 rounded-2xl p-3 mb-3"
        >
            {/* Image */}
            <Image
                source={{ uri: item.image }}
                className="w-20 h-20 rounded-lg"
                resizeMode="cover"
            />

            {/* Info */}
            <View className="flex-1 ml-4">
                <Text className="text-black text-base font-semibold">
                    {item.title}
                </Text>
                <Text className="text-black text-base font-semibold">
                    {item.pricePerItem} {item.currency}
                </Text>
            </View>

            {/* Delete + Buttons */}
            <View className="items-end">
                {/* Delete icon */}
                <TouchableOpacity
                    onPress={() => onDelete(item.id)}
                    className="mb-2 mt-0 p-0"
                >
                    <Icons.Delete />
                </TouchableOpacity>

                {/* +/- */}
                <View className="flex-row items-center space-x-2">
                    <TouchableOpacity
                        onPress={() => onUpdateCount(item.id, item.count - 1)}
                        className="w-8 h-8 bg-purple-500 rounded-full items-center justify-center"
                    >
                        <Icons.Negative />
                    </TouchableOpacity>

                    <Text className="text-base font-medium m-3">{item.count}</Text>

                    <TouchableOpacity
                        onPress={() => onUpdateCount(item.id, item.count + 1)}
                        className="w-8 h-8 bg-purple-500 rounded-full items-center justify-center"
                    >
                        <Icons.Pozitive />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default BasketItem;
