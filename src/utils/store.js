// import { MMKV } from 'react-native-mmkv'

// export const storage = new MMKV()

import { MMKV } from 'react-native-mmkv'

export const storage = new MMKV()

export const getToken = () => storage.getString('accessToken')
export const getRefreshToken = () => storage.getString('refreshToken')

export const setToken = (token) => storage.set('accessToken', token)
export const setRefreshToken = (token) => storage.set('refreshToken', token)

export const clearToken = () => {
    storage.delete('accessToken')
    storage.delete('refreshToken')
} 