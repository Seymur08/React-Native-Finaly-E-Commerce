import { View, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import { Icons } from "../../assets/icons/index.js";

const SearchBar = ({ searchtext, setSearchText, SearchCategory }) => {
    return (
        <View className="flex-row items-center my-4">
            {searchtext.length > 0 &&
                <TouchableOpacity
                    onPress={() => setSearchText('')}
                    className="bg-gray-100 p-5 rounded-full mr-4">
                    <Icons.Back />

                </TouchableOpacity>}

            <View className="flex-1 flex-row items-center bg-gray-100 rounded-full px-6">
                <Icons.Search />
                <TextInput
                    value={searchtext}
                    onChangeText={setSearchText}
                    onSubmitEditing={() => SearchCategory(searchtext)}

                    placeholder="Search"
                    className="flex-1 py-4 text-lg text-black "
                />
                {searchtext.length > 0 &&
                    <TouchableOpacity onPress={() => setSearchText('')}>
                        <Icons.Clear />
                    </TouchableOpacity>
                }
            </View>
        </View>
    )
}

export default SearchBar

