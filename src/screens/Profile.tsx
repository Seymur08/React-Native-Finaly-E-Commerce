// import { Text, View, Platform, TouchableOpacity } from 'react-native'
// import { useMMKVBoolean } from 'react-native-mmkv';
// import StyledView from '../components/StyledView.jsx'
// import { request, PERMISSIONS } from 'react-native-permissions'
// import { useEffect, useState } from 'react';
// import { launchImageLibrary } from 'react-native-image-picker';
// import { useTranslation } from 'react-i18next'
// import LanguageSelect from '../components/LanguageSelect.tsx';
// import FastImage from 'react-native-fast-image';



// const Profile = () => {
//     const [filePath, setFilePath] = useState(null);

//     const { t, i18n } = useTranslation();
//     const os = Platform.OS;
//     const [isAuthenticated, setAuthenticated] = useMMKVBoolean('isAuthenticated')


//     const HandlePrifilePictureSelect = () => {
//         const permission = os === 'ios' ? PERMISSIONS.IOS.PHOTO_LIBRARY : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
//         request(permission).then((result) => {
//             console.log('Permission result:', result)
//             if (result === 'granted') {
//                 launchImageLibrary(
//                     {
//                         mediaType: 'photo',
//                         // includeBase64: true,
//                     },
//                     response => {
//                         if (!response.didCancel && !response.errorCode) {

//                             console.log(response.assets[0].uri)
//                             setFilePath(response.assets[0].uri);
//                         }
//                     },
//                 )
//             }
//             else {
//                 console.log('Permission denied')

//             }
//         }).catch((error) => {
//             console.log('Permission request result:', error)

//         })

//     };


//     return (
//         <StyledView>
//             <View className={`justify-center items-center`}>
//                 <View className='w-full items-end p-5'>
//                     <LanguageSelect />
//                 </View>
//                 <TouchableOpacity onPress={HandlePrifilePictureSelect}
//                     className='w-[150px] h-[150px] rounded-lg bg-gray-300 overflow-hidden'>
//                     <FastImage resizeMode='contain' style={{ width: 150, height: 150, overflow: 'hidden' }} source={{ uri: filePath || "https://as2.ftcdn.net/v2/jpg/03/31/69/91/1000_F_331699188_lRpvqxO5QRtwOM05gR50ImaaJgBx68vi.jpg" }} />
//                 </TouchableOpacity>

//                 <Text className='text-white mt05 text-2xl'>{t("hello")}</Text>



//                 <TouchableOpacity onPress={() => {
//                     setAuthenticated(false);
//                 }} style={{
//                     width: 100, height: 40, backgroundColor: "blue", borderRadius: 8, marginTop: 20,
//                     paddingHorizontal: 25, paddingVertical: 10

//                 }}>
//                     <Text style={{
//                         color: 'white', fontSize: 15, textAlign: 'center',
//                     }}>
//                         LogOut
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         </StyledView>

//     )
// }

// export default Profile



// // import { StyleSheet, Text, View } from 'react-native'
// // import React from 'react'

// // const Profile = () => {
// //     return (
// //         <View>
// //             <Text style={{ backgroundColor: 'red' }}>Profile</Text>
// //         </View>
// //     )
// // }

// // export default Profile

// // const styles = StyleSheet.create({})