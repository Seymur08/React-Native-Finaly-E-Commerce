// import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native'
// import React, { useState } from 'react'
// import { useMMKVBoolean, useMMKVString } from 'react-native-mmkv';


// const Login = () => {

//     const [formdata, setData] = useState({})
//     const [showPassword, setShowPassword] = useState(false)
//     const [isAuthenticated, setAuthenticated] = useMMKVBoolean('isAuthenticated')
//     const [accessToken, setaccessToken] = useMMKVString('accessToken')


//     const handleInput = (text, type) => {
//         setData(prev => ({
//             ...prev,
//             [type]: text
//         })
//         )
//     }


//     return (
//         <ScrollView>
//             <View style={{
//                 flex: 1,
//                 justifyContent: 'center',
//                 alignItems: 'center'
//             }}>
//                 <Text style={{ fontSize: 24, fontWeight: '600' }}>Login</Text>

//                 <TextInput onChangeText={(text) => {
//                     handleInput(text, 'email')
//                 }} style={{
//                     borderWidth: 1, borderColor: 'blue',
//                     width: 300, height: 40, borderRadius: 10,
//                     paddingLeft: 15, marginTop: 10
//                 }} placeholder='Enter Email' />



//                 <View style={{
//                     borderWidth: 1, borderColor: 'blue',
//                     width: 300, height: 40,
//                     borderRadius: 10,
//                     // paddingLeft: 15,
//                     marginTop: 10,
//                     position: 'relative'
//                 }}>

//                     <TextInput
//                         onChangeText={(text) => {
//                             handleInput(text, 'password')
//                         }} secureTextEntry={showPassword} style={{
//                             borderWidth: 1, borderColor: 'blue',
//                             width: 300, height: 40,
//                             borderRadius: 10,
//                             // paddingLeft: 15, marginTop: 10
//                         }} placeholder='Enter Password' />
//                     <TouchableOpacity onPress={() => {
//                         setShowPassword(op => !op)
//                     }} style={{ position: 'absolute', right: 10, top: 10 }}>
//                         <Text>X</Text>
//                     </TouchableOpacity>
//                 </View>

//                 <TouchableOpacity onPress={() => {
//                     setAuthenticated(true);
//                     console.log(formdata)
//                 }} style={{
//                     width: 100, height: 40, backgroundColor: "blue", borderRadius: 8, marginTop: 20,
//                     paddingHorizontal: 25, paddingVertical: 10

//                 }}>
//                     <Text style={{
//                         color: 'white', fontSize: 15, textAlign: 'center',
//                     }}>
//                         Submit
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     )
// }

// export default Login

// const styles = StyleSheet.create({})