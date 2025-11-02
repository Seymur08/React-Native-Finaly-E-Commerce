import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import api from "../../utils/axios";
import { SingUp } from "../../api/productApi";



const CreateAccountScreen = () => {

    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigation = useNavigation();

    const handleSignup = async () => {
        try {
            await SingUp(firstname, lastname, email, password)
            navigation.navigate('LoginScreen');
        } catch (error) {
            console.log(error.res?.data || error.message);
        }
    };


    return (
        <SafeAreaView className="flex-1 bg-white px-5 pt-10">
            {/* Title */}
            <Text className="text-3xl font-bold text-black mb-8">Create Account</Text>

            {/* Input fields */}
            <TextInput
                placeholder="Firstname"
                placeholderTextColor="#999"
                value={firstname}
                onChangeText={setFirstname}
                className="bg-gray-100 rounded-lg p-4 text-base mb-4"
            />
            <TextInput
                placeholder="Lastname"
                placeholderTextColor="#999"
                value={lastname}
                onChangeText={setLastname}
                className="bg-gray-100 rounded-lg p-4 text-base mb-4"
            />
            <TextInput
                placeholder="Email Address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                className="bg-gray-100 rounded-lg p-4 text-base mb-4"
            />
            <TextInput
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                className="bg-gray-100 rounded-lg p-4 text-base mb-6"
            />

            {/* Continue button */}
            <TouchableOpacity
                onPress={() => handleSignup()}
                className="bg-[#8b5cf6] rounded-full py-4">
                <Text className="text-center text-white text-lg font-medium">Continue</Text>
            </TouchableOpacity>

            {/* Sign in link */}
            <View className="flex-row justify-center items-center mt-4">
                <Text className="text-gray-700">Already have an Account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
                    <Text className="font-bold text-purple-600">Sign In</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}


export default CreateAccountScreen