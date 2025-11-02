import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, ActivityIndicator } from 'react-native';
import SimilarProduct from '../../components/HomePage/SimilarProduct.jsx';
import api from '../../utils/axios.js';
import { GetSimilarById } from '../../api/productApi.js';

const SimilarProductsScreen = ({ route }) => {

    const { product } = route.params;

    return (
        <View className="flex-1 bg-white px-4 pt-10">

            <Text className="text-white text-lg mb-3">53 Results Found</Text>
            <FlatList
                data={product}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                keyExtractor={(item, index) => item._id || item.id || index.toString()}
                renderItem={({ item }) => (
                    <SimilarProduct item={item} />
                )}
                showsVerticalScrollIndicator={false}
            />


        </View>
    );
};

export default SimilarProductsScreen;
