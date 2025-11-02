import { StyleSheet, Text, TouchableOpacity, View, FlatList, Image } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image';
import { Icons } from '../../assets/icons';
import { useNavigation } from '@react-navigation/native';


const ShowProductsList = ({ products, onAddToFavorites, isFavorites, title }) => {

    const navigation = useNavigation();

    return (
        <View>
            <View className="flex-row justify-between items-center mt-6 mb-2">
                <Text className="text-lg font-bold text-black-600">{title}</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate("SimilarProductsScreen", { product: products })}
                    className="text-gray-500">
                    <Text className="text-gray-500 font-semibold">
                        See All
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={products}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => {

                    const isFav = isFavorites?.some(fav => fav.id === item._id);

                    return (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('ProductDetailScreen', { id: item._id })} className="bg-gray-50 rounded-2xl p-2 mr-4 w-48 ">

                            <FastImage
                                source={{ uri: item.images[0] }}
                                style={{ height: 150, marginBottom: 4, borderRadius: 5 }}
                                resizeMode={FastImage.resizeMode.cover}
                            />
                            <TouchableOpacity
                                onPress={() => onAddToFavorites(item._id)}
                                className="absolute top-2 right-2 rounded-full p-1 "
                            >
                                <Icons.Heart fill={isFav ? '#e32412' : 'white'} />
                            </TouchableOpacity>

                            <Text className="mt-2 text-lg font-semibold">{item.title}</Text>
                            <Text className="mt-1 text-gray-700 font-bold">{item.price}{item.currency}</Text>

                        </TouchableOpacity>
                    )
                }}
            />
        </View>
    )
}

export default ShowProductsList

