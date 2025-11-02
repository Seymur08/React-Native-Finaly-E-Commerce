import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator, TextInput, FlatList } from "react-native";
import FastImage from "react-native-fast-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icons } from "../../assets/icons";
import { useNavigation } from "@react-navigation/native";
import NoResult from '../../components/HomePage/NoResult.jsx'

const SearchProducts = ({ products }) => {

  const navigation = useNavigation();

  return (
    <ScrollView showsVerticalScrollIndicator={false} className="px-4">
      {products.length > 0 ? (
        <>
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            {products?.length} Results Found
          </Text>

          <View

            className="flex-row flex-wrap justify-between">
            {products?.map((item) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('ProductDetailScreen', { id: item._id })}
                key={item._id}
                className="w-[48%] bg-gray-100 rounded-2xl mb-4 p-2"
              >
                <View className="relative">
                  <FastImage
                    source={{ uri: item.images[0] }}
                    style={{ width: '100%', height: 150, borderRadius: 16 }}
                    resizeMode={FastImage.resizeMode.cover}
                  />
                  <TouchableOpacity className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5">
                    <Icons.Heart />
                  </TouchableOpacity>
                </View>

                <Text
                  numberOfLines={2}
                  className="text-gray-900 text-sm font-medium mt-2"
                >
                  {item.title}
                </Text>

                <Text className="text-black font-bold text-base mt-1">
                  {item.currency} {item.price}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : (
        <NoResult />
      )}
    </ScrollView>
  )
}

export default SearchProducts
