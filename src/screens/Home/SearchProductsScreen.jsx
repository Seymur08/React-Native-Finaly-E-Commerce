
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import api from "../../utils/axios";
import { getToken } from "../../utils/store";

const SearchProductsScreen = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showfilter, setShowFilter] = useState(false);

    // İstifadəçi tarixini yüklə
    const loadHistory = async () => {
        try {
            const token = await getToken();
            const response = await api.get("/search/history", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setHistory(response.data.content || []);
        } catch (error) {
            console.error("Failed to load history:", error);
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    // Məhsulları axtar
    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        try {
            const token = await getToken();
            const response = await api.get(`/search?searchterm=${query}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setResults(response.data.content || []);
            loadHistory(); // axtarışdan sonra tarixi yenilə
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setLoading(false);
        }
    };


    console.log("results")
    console.log(results)
    console.log("results")

    return (
        <View className="flex-1 bg-white px-4 py-4">
            {/* <View className="flex-row items-center my-4">
                {searchtext.length > 0 &&
                    <TouchableOpacity className="bg-gray-100 p-5 rounded-full mr-4">
                        <Icons.Back />
                    </TouchableOpacity>}

                <View className="flex-1 flex-row items-center bg-gray-100 rounded-full px-6">
                    <Icons.Search />
                    <TextInput
                        value={searchtext}
                        onChangeText={setSearchText}
                        placeholder="Search"
                        className="flex-1 py-4 text-lg text-black "
                    />
                    {searchtext.length > 0 &&
                        <TouchableOpacity onPress={() => setSearchText('')}>
                            <Icons.Clear />
                        </TouchableOpacity>
                    }
                </View>
            </View> */}
            <Text>Salam</Text>
        </View>
    );
};

export default SearchProductsScreen;





// import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
// import React, { useState } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import { Icons } from "../../assets/icons/index.js";

// const SearchBar = ({
//     searchtext,
//     setSearchText,
//     categories,
//     currencies,
//     selectedCurrency,
//     selectedCategory,
//     handleSearchFilter,
//     setSelectedCategory,
//     setSelectedCurrency }) => {

   
//     return (
//         <View className="flex-column">
//             {/* Search Input */}

//             <View className="flex-row items-center my-4">
//                 {/* <View className="flex-row items-center my-4">
//                     {searchtext.length > 0 &&
//                         <TouchableOpacity
//                             onPress={() => navigate.goBack()}
//                             className="bg-gray-100 p-5 rounded-full mr-4">
//                             <Icons.Back />
//                         </TouchableOpacity>}
//                     <View className="flex-1 flex-row items-center bg-gray-100 rounded-full px-6">
//                         <Icons.Search />
//                         <TextInput
//                             value={searchtext}
//                             onChangeText={setSearchText}
//                             placeholder="Search"
//                             className="flex-1 py-4 text-lg text-black "
//                             onSubmitEditing={handleSearchFilter}
//                         />
//                         {searchtext.length > 0 &&
//                             <TouchableOpacity onPress={() => setSearchText('')}>
//                                 <Icons.Clear />
//                             </TouchableOpacity>
//                         }
//                     </View>
//                 </View> */}
//                 <View className="flex-row items-center my-4">
//                     {searchtext?.length > 0 &&
//                         <TouchableOpacity
//                             //  onPress={() => navigation.goBack()}
//                             onPress={() => setSearchText('')}
//                             className="bg-gray-100 p-5 rounded-full mr-4">
//                             <Icons.Back />
//                         </TouchableOpacity>
//                     }
//                     <View className="flex-1 flex-row items-center bg-gray-100 rounded-full px-6">
//                         <Icons.Search />
//                         <TextInput
//                             value={searchtext}
//                             onChangeText={setSearchText}
//                             onFocus={() => setShowHistory(true)}   // fokus olanda göstər
//                             onBlur={() => setShowHistory(false)}
//                             placeholder="Search"
//                             className="flex-1 py-4 text-lg text-black"
//                             onSubmitEditing={handleSearchFilter}
//                         />
//                         {searchtext?.length > 0 &&
//                             <TouchableOpacity onPress={() => setSearchText('')}>
//                                 <Icons.Clear />
//                             </TouchableOpacity>
//                         }
//                     </View>
//                 </View>

//             </View>

//             {/* Filter: Currency + Category */}
//             {searchtext?.length > 0 && (
//                 <View className="flex-row items-center my-4 space-x-4">

//                     <View className="flex-1 bg-gray-100 rounded-full overflow-hidden px-3">
//                         {/* <Picker
//                             selectedValue={selectedCurrency}
//                             onValueChange={(value) => handleChange(value)}
//                         >
//                             {currencies.map((c, index) => (
//                                 <Picker.Item key={index} label={c.value} value={c.value} />
//                             ))}
//                         </Picker> */}
//                         <Picker
//                             selectedValue={selectedCurrency}
//                             onValueChange={value => setSelectedCurrency(value)}
//                         >
//                             {currencies.map(c => <Picker.Item key={c.value} label={c.value} value={c.value} />)}
//                         </Picker>
//                     </View>

//                     <View className="flex-1 bg-gray-100 rounded-full overflow-hidden px-3">

//                         <Picker
//                             selectedValue={selectedCategory}
//                             onValueChange={value => setSelectedCategory(value)}
//                         >
//                             {categories.map(cat => <Picker.Item key={cat} label={cat} value={cat} />)}
//                         </Picker>
//                     </View>
//                 </View>
//             )}


//         </View>
//     );
// };

// export default SearchBar;



// import { ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput, Image, FlatList, ActivityIndicator } from 'react-native'
// import React, { useCallback, useEffect, useState } from 'react'
// import List from '../../components/HomePage/List.jsx'
// import Banner from '../../components/HomePage/Banner.jsx'
// import { Link, useFocusEffect } from '@react-navigation/native'
// import { useMMKVBoolean } from 'react-native-mmkv';
// import StyledView from '../../components/StyledView.jsx'
// import DarkModeToggle from '../../components/DarkModeToggle.jsx'
// import api from "../../utils/axios.js"
// import { SafeAreaView } from 'react-native-safe-area-context'
// import Icon from "react-native-vector-icons/Ionicons";
// import FastImage from 'react-native-fast-image';
// import basket from '../../assets/icons/basket.png'
// import search from '../../assets/icons/search.png'
// import like from '../../assets/icons/like.png'
// import { Heart } from "lucide-react-native"; // lucide-react-native və ya başqa icon kitabxanası
// import Navigator from '../../stacks/Navigator.jsx'
// import { useNavigation } from "@react-navigation/native";
// import { Icons } from '../../assets/icons/index.js'
// import Category from '../../components/HomePage/Category.jsx'
// import AllProducts from '../../components/HomePage/AllProducts.jsx'
// import HewInProducts from '../../components/HomePage/HewInProducts.jsx'
// import SearchProducts from '../../components/HomePage/SearchProducts.jsx'
// import SearchBar from '../../components/SearchBar.jsx'
// import SearchProductsScreen from '../Home/SearchProductsScreen.jsx'

// import { AddToFavorites, getAllFavorites, getAllNewProducts, getAllProducts, GetHistory } from "../../api/productApi.js";


// const HomePage = () => {

//     const [searchtext, setSearchText] = useState('');

//     const [filteredProducts, setFilteredProducts] = useState([]);

//     const [products, setProducts] = useState([]);

//     const [productsnew, setProductsNew] = useState([]);

//     const [allFavorites, setAllFavorites] = useState([]);
//     const [searchHistory, setsearchHistory] = useState([]);

//     const navigation = useNavigation();

//     const currencies = [
//         { value: "USD" },
//         { value: "EUR" },
//         { value: "GBP" },
//         { value: "AZN" },
//         { value: "RUB" },
//         { value: "JPY" },
//     ];
//     const [selectedCurrency, setSelectedCurrency] = useState(currencies[0].value);

//     const [selectedCategory, setSelectedCategory] = useState('');


//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 const history = await GetHistory();
//                 setsearchHistory(history);
//             } catch (error) {
//                 console.log("Error fetching history:", error);
//             }
//         };

//         fetchProducts();
//     }, []);

//     // new products
//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 const newproducts = await getAllNewProducts();
//                 setProductsNew(newproducts);
//             } catch (error) {
//                 console.log("Error fetching productsnew:", error);
//             }
//         };

//         fetchProducts();
//     }, []);


//     // all products
//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 const allproducts = await getAllProducts(); // await vacibdir
//                 // setProducts(allproducts.products);
//                 setProducts(allproducts?.products || []); // undefined yoxlaması
//             } catch (error) {
//                 console.log("Error fetching products:", error);
//             }
//         };

//         fetchProducts();

//     }, []);




//     const handleAddToFavorites = async (productId) => {

//         const fetchProducts = async () => {
//             try {

//                 const isAlreadyFav = allFavorites.some(fav => fav.id === productId);

//                 if (isAlreadyFav) {
//                     await RemoveFromFavorites(productId);
//                     setAllFavorites(prev => prev.filter(fav => fav.id !== productId));
//                 } else {
//                     await AddToFavorites(productId);
//                     const product = products.find(p => p._id === productId) || productsnew.find(p => p._id === productId);
//                     setAllFavorites(prev => [...prev, { id: productId, ...product }]);
//                 }

//             } catch (error) {
//                 console.log("product not found", error);
//             }
//         };

//         fetchProducts();

//     }

//     useFocusEffect(
//         useCallback(() => {
//             const fetchFavorites = async () => {
//                 try {
//                     const allFavorites = await getAllFavorites();
//                     setAllFavorites(allFavorites);
//                 } catch (error) {
//                     console.log("Error fetching favorites:", error);
//                 }
//             };
//             fetchFavorites();
//         }, [])
//     );

//     const [categories, setCategory] = useState([])


//     useEffect(() => {
//         if (products?.length > 0) {
//             const uniqueCategories = [...new Set(products.map(p => p.category))];
//             setCategory(uniqueCategories);
//         }
//     }, [products]);

//     const handleSearchFilter = async () => {
//         try {
//             const response = await api.get(`https://ilkinibadov.com/api/v1/products?page=1&limit=10&&category=${selectedCategory}&currency=${selectedCurrency}`);
//             setFilteredProducts(response.data.products);
//         } catch (error) {
//             console.log("Error fetching products:", error);
//         }
//     };

//     console.log(" HomePage searchHistory")
//     console.log(searchHistory)
//     console.log(" HomePage searchHistory")

//     return (
//         <SafeAreaView className="flex-1 bg-white">
//             <ScrollView showsVerticalScrollIndicator={false} className="px-4">
//                 {/* Header */}
//                 {searchtext.length <= 0 &&
//                     <View className="flex-row justify-between items-center mt-2 mb-4">
//                         <Text className="text-4xl font-extrabold text-purple-600">
//                             Sh<Text className="text-purple-400">op</Text><Text className="text-lime-400">.</Text>
//                         </Text>
//                         <TouchableOpacity
//                             onPress={() => navigation.navigate("BasketScreen")}

//                             className="p-3 rounded-full bg-[#8E6CEF]">
//                             <Icons.Basket />
//                         </TouchableOpacity>
//                         <TouchableOpacity
//                             onPress={() => navigation.navigate("BasketScreen")}

//                             className="p-3 rounded-full bg-[#8E6CEF]">
//                             <Icons.Basket />
//                         </TouchableOpacity>
//                     </View>}

//                 {/* Search */}
//                 <SearchBar searchtext={searchtext} setSearchText={setSearchText} categories={categories} currencies={currencies} selectedCurrency={selectedCurrency} handleSearchFilter={handleSearchFilter} setSelectedCategory={setSelectedCategory} setSelectedCurrency={setSelectedCurrency} />

//                 {searchtext.length > 0 ?
//                     (
//                         <SearchProducts products={filteredProducts} />
//                     ) : (
//                         <>
//                             {/* Categories */}
//                             < Category products={products} />

//                             {/* New In */}
//                             <HewInProducts productsnew={productsnew} isFavorites={allFavorites} onAddToFavorites={handleAddToFavorites} />

//                             {/* All Products */}
//                             <AllProducts products={products} isFavorites={allFavorites} onAddToFavorites={handleAddToFavorites} />
//                         </>
//                     )}

//             </ScrollView>

//         </SafeAreaView >

//     )
// }


// export default HomePage
