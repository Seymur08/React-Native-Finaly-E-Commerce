import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from "@react-navigation/native";
import { Icons } from '../../assets/icons/index.js'
import Category from '../../components/HomePage/Category.jsx'
import ShowProductsList from '../../components/HomePage/ShowProductsList.jsx'
import SearchProducts from '../../components/HomePage/SearchProducts.jsx'
import SearchBar from '../../components/HomePage/SearchBar.jsx'



import { AddToFavorites, DeleteFavorites, getAllFavorites, getAllNewProducts, getAllProducts, GetCategory } from "../../api/productApi.js";


const HomePage = () => {

    const [searchtext, setSearchText] = useState('');

    const [filtercategory, setFilterCategory] = useState([]);

    const [products, setProducts] = useState([]);

    const [productsnew, setProductsNew] = useState([]);

    const [allFavorites, setAllFavorites] = useState([]);

    const navigation = useNavigation();


    // new products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const newproducts = await getAllNewProducts();
                setProductsNew(newproducts);
            } catch (error) {
                console.log("Error fetching productsnew:", error);
            }
        };

        fetchProducts();
    }, []);


    // all products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const allproducts = await getAllProducts();
                setProducts(allproducts.products);
            } catch (error) {
                console.log("Error fetching products:", error);
            }
        };

        fetchProducts();

    }, []);

    const SearchCategory = async (category) => {
        const fetchProducts = async () => {
            try {
                const searchCategory = await GetCategory(category);
                setFilterCategory(searchCategory);
            } catch (error) {
                console.log("Error fetching products:", error);
            }
        };

        fetchProducts();
    }



    const handleAddToFavorites = async (productId) => {

        const fetchProducts = async () => {
            try {

                const isAlreadyFav = allFavorites.some(fav => fav.id === productId);

                if (isAlreadyFav) {
                    await DeleteFavorites(productId);
                    setAllFavorites(prev => prev.filter(fav => fav.id !== productId));
                } else {
                    await AddToFavorites(productId);
                    const product = products.find(p => p._id === productId) || productsnew.find(p => p._id === productId);
                    setAllFavorites(prev => [...prev, { id: productId, ...product }]);
                }

                const updatedFavorites = await getAllFavorites();
                setAllFavorites(updatedFavorites);


            } catch (error) {
                console.log("product not found", error);
            }
        };

        fetchProducts();

    }

    useFocusEffect(
        useCallback(() => {
            const fetchFavorites = async () => {
                try {
                    const allFavorites = await getAllFavorites();
                    setAllFavorites(allFavorites);
                } catch (error) {
                    console.log("Error fetching favorites:", error);
                }
            };
            fetchFavorites();
        }, [])
    );


    return (
        <SafeAreaView className="flex-1 ">
            <ScrollView showsVerticalScrollIndicator={false} className="px-4">

                {/* Header */}
                {searchtext.length <= 0 &&
                    <View className="flex-row justify-between items-center mt-2 mb-4">
                        <Text className="text-4xl font-extrabold text-purple-600">
                            <Text className="text-purple-600">Sh</Text>
                            <Text className="text-purple-400">op</Text>
                            <Text className="text-lime-400">.</Text>
                        </Text>

                        <TouchableOpacity
                            onPress={() => navigation.navigate("BasketScreen")}

                            className="p-4 rounded-full bg-[#8E6CEF]">
                            <Icons.Basket />
                        </TouchableOpacity>

                    </View>}

                {/* Search */}
                <SearchBar searchtext={searchtext} setSearchText={setSearchText} SearchCategory={SearchCategory} />

                {searchtext.length > 0 ?
                    (
                        <SearchProducts products={filtercategory} />
                    ) : (
                        <>
                            {/* Categories */}
                            < Category products={products} />

                            {/* New In */}
                            <ShowProductsList products={productsnew} isFavorites={allFavorites} onAddToFavorites={handleAddToFavorites} title={"New In"} />

                            {/* All Products */}
                            <ShowProductsList products={products} isFavorites={allFavorites} onAddToFavorites={handleAddToFavorites} title={"All Products"} />
                        </>
                    )}

            </ScrollView>

        </SafeAreaView >

    )
}


export default HomePage

