import React, { useCallback, useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import api from "../utils/axios";
import { clearToken, getToken } from "../utils/store";
import { Icons } from "../assets/icons";
import { UserInfo } from "../api/productApi";

const ProfileScreen = () => {
    
    const [user, setUser] = useState(null);

    const navigation = useNavigation();

    useEffect(() => {
        try {
            const userinfo = async () => {
                const res = await UserInfo();
                setUser(res);
            };
            userinfo();
        } catch (error) {
            console.log("error userInfo : ", error)
        }

    }, []);

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");
            console.log("Success", "Logged out successfully!");
            clearToken()
            navigation.reset({
                index: 0,
                routes: [{ name: 'Auth' }],
            });

        } catch (error) {
            console.log("Error", "Logout failed.");
        }
    };

    return (


        <SafeAreaView className="flex-1 bg-white px-4 py-4 justify-between ">
            {/* Profile info */}
            <View className="items-center w-full">
                <Image
                    source={{ uri: "https://cdn-icons-png.flaticon.com/512/219/219983.png" }}
                    className="w-24 h-24 rounded-full mb-5"
                />

                {/* Name & Email */}
                <View className="w-full bg-gray-100 rounded-2xl px-5 py-3 ">
                    <Text className="text-lg font-bold text-black">{user?.firstname}</Text>
                    <Text className="text-gray-500">{user?.email}</Text>
                </View>

                {/* Menu Items */}
                <View className="mt-6 w-full">
                    <TouchableOpacity className="bg-gray-100 rounded-2xl px-5 py-4 mb-3 flex-row justify-between items-center">
                        <Text className="text-base text-black">Support</Text>
                        <Icons.Right />
                    </TouchableOpacity>

                    <TouchableOpacity className="bg-gray-100 rounded-2xl px-5 py-4 flex-row justify-between items-center">
                        <Text className="text-base text-black">Terms & Conditions</Text>
                        <Icons.Right />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Sign Out */}
            <TouchableOpacity
                onPress={() => handleLogout()}
                className="w-full items-center py-4">
                <Text className="text-red-500 font-semibold text-base">Sign Out</Text>
            </TouchableOpacity>
        </SafeAreaView>


    );
}


export default ProfileScreen