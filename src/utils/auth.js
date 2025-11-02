import axios from "axios";

import { getRefreshToken, setToken, setRefreshToken, clearToken } from "./store.js";

// export const refreshToken = async () => {
//     const refreshToken = getRefreshToken();
//     console.log("Stored refresh token:", refreshToken);

//     if (!refreshToken) {
//         throw new Error("No refresh token available");
//     }

//     try {
//         const res = await axios.post('https://ilkinibadov.com/api/v1/auth/refresh', {
//             refreshToken
//         });

//         console.log("Refresh response:", res.data);
//         const { accessToken, refreshToken: newRefreshToken } = res.data;

//         console.log("accessToken ", accessToken)
//         console.log("refreshToken ", refreshToken)
//         console.log("newRefreshToken ", newRefreshToken)
//         setToken(accessToken);
//         setRefreshToken(newRefreshToken);

//         return accessToken
//     } catch (error) {
//         console.error("Error refreshing token:", error);
//         clearToken();
//         throw error;
//     }
// }

export const refreshToken = async () => {
    const refreshToken = getRefreshToken();
    console.log("Stored refresh token:", refreshToken);

    if (!refreshToken) {
        throw new Error("No refresh token available");
    }

    try {
        const res = await axios.post('https://ilkinibadov.com/api/v1/auth/refresh', {
            refreshToken
        });

        console.log("Refresh response:", res.data);
        const { accessToken, refreshToken: newRefreshToken } = res.data;

        console.log("accessToken:", accessToken);
        console.log("newRefreshToken:", newRefreshToken);

        if (typeof accessToken === 'string') {
            setToken(accessToken);
        }

        if (typeof newRefreshToken === 'string') {
            setRefreshToken(newRefreshToken);
        }

        return accessToken;
    } catch (error) {
        console.error("Error refreshing token:", error);
        clearToken();
        throw error;
    }
};


// Çox gözəl sualdır — gəlin problemi tam aydın şəkildə izah edim ki, niyə refresh token mexanizmi əvvəl işləmirdi və indi düzəldi.

// ---

// ## 🧠 Problem harada idi?

// ### 🔴 1. **Server refresh zamanı `refreshToken` göndərmirdi**
// Sən refresh zamanı bu kodu yazmışdın:

// ```js
// const { accessToken, refreshToken: newRefreshToken } = res.data;
// setRefreshToken(newRefreshToken); // ❌
// ```

// Amma server cavabında **yalnız `accessToken`** gəlirdi. `refreshToken` isə `undefined` olurdu.

// ---

// ### 🔴 2. **`undefined` dəyəri MMKV-yə yazmağa çalışırdın**
// Bu zaman aşağıdakı xəta baş verirdi:

// > `MMKV::set: 'value' argument is not of type bool, number, string or buffer!`

// Çünki `MMKV` yalnız `string`, `number`, `boolean` və `Buffer` tipini qəbul edir. `undefined` və ya `null` yazmaq olmaz.

// ---

// ### 🔴 3. Refresh zamanı `getRefreshToken()` artıq `undefined` qaytarırdı
// Nəticədə refresh prosesi bu hissədə dayanırdı:

// ```js
// const refreshToken = getRefreshToken();
// if (!refreshToken) {
//   throw new Error("No refresh token available");
// }
// ```

// ---

// ## ✅ Problemi necə düzəltdin?

// Sən refresh cavabını `console.log` ilə yoxladın və gördün ki, `refreshToken` gəlmir. Sonra kodu belə dəyişdin:

// ```js
// if (typeof newRefreshToken === 'string') {
//   setRefreshToken(newRefreshToken);
// }
// ```

// Bu dəyişikliklə `undefined` dəyəri artıq MMKV-yə yazılmır və refresh prosesi normal işləyir.

// ---

// ## 📌 Nəticə

// **Problem:** refresh zamanı server `refreshToken` göndərmirdi, amma sən onu yazmağa çalışırdın.

// **Həll:** `refreshToken` varsa — yaz, yoxdursa — yazma.

// Bu cür tip yoxlaması (`typeof === 'string'`) refresh mexanizmini sabit və təhlükəsiz edir.

// İndi refresh token mexanizminin niyə əvvəl işləmədiyini tam başa düşdün. İstəsən, bu cür təhlükəsizlik yoxlamalarını digər hissələrə də əlavə edə bilərik. Davam edək?
