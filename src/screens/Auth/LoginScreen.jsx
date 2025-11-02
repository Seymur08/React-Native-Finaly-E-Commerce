import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { Login } from '../../api/productApi';



export default function LoginScreen() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigation = useNavigation();

    const handleSignin = async () => {
        try {
            const response = Login(email, password)
            navigation.reset({
                index: 0,
                routes: [{ name: 'Tab' }],
            });

            console.log(response);
        } catch (error) {
            console.log(error.response || error.message);
        }
    };


    return (
        <View className="flex-1 bg-white px-6 rounded-t-3xl mt-[123px] h-auto">
            {/* Title */}
            <Text className="text-3xl font-bold mb-8">Sign in</Text>

            {/* Email */}
            <TextInput
                className="bg-gray-100 rounded-xl px-4 py-3 mb-4 text-gray-500"
                placeholder="Email Address"
                placeholderTextColor="#A0A0A0"
                value={email}
                onChangeText={setEmail}
            />

            {/* Password */}
            <TextInput
                className="bg-gray-100 rounded-xl px-4 py-3 mb-6 text-gray-500"
                placeholder="Password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {/* Continue Button */}
            <TouchableOpacity
                onPress={() => handleSignin()}

                className="bg-purple-500 rounded-xl py-3 mb-4 items-center">
                <Text className="text-white font-semibold text-lg">Continue</Text>
            </TouchableOpacity>

            {/* Sign up Link */}
            <View className="flex-row justify-center items-center mt-4">
                <Text className="text-gray-700">Don’t have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("CreateAccountScreen")}>
                    <Text className="font-bold text-purple-600">Create One</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}

