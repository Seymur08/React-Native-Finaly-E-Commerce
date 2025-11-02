import api from "../utils/axios.js"
import { getToken, setRefreshToken, setToken } from "../utils/store.js";


export async function getAllProducts() {
    const res = await api.get("/products");
    return res.data;
}

export async function getAllNewProducts() {
    const res = await api.get("/products/new")
    return res.data;
}

export async function AddToFavorites(productId) {
    const res = await api.post("/favorites/add",
        { productId },
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return res.data;
}

export async function getAllFavorites() {
    const res = await api.get("/favorites/products", {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    })

    return res.data;
}


export async function DeleteFavorites(productId) {
    const res = await api.delete(`/favorites/delete/${productId}`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    })

    return res.data;
}

export async function AddBasket(productId, count) {
    const response = await api.post('/basket/add',
        {
            productId: productId,
            count: count,
        },
        {
            headers: {

                Authorization: `Bearer ${getToken()}`

            },
        }
    );

    return response.data;
}

export async function GetAllBasket() {
    const res = await api.get('/basket/products', {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    })

    return res.data.content;
}


export async function DeleteBasket(productId) {
    const res = await api.delete(`/basket/delete/${productId}`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    })

    return res.data;
}

export async function UpdateBasket(basketItemId, newCount) {

    const res = await api.patch(`/basket/update/${basketItemId}`, {
        basketItemId,
        newCount,
    });

    return res.data;
}


export async function GetProductDetails(id) {

    const res = await api.get(`/products/${id}/details`)

    return res.data;

}

export async function GetCategory(category) {

    const res = await api.get(`/products/category/${category}`);

    return res.data;

}


export async function GetSimilarById(productId) {

    const res = await api.get(`/products/${productId}/similar`);

    return res.data;

}


export async function Login(email, password) {

    const response = await api.post('/auth/login', {
        email,
        password,
    });
    const { accessToken, refreshToken } = response.data;
    setToken(accessToken);
    setRefreshToken(refreshToken);
    return res.data;

}


export async function UserInfo() {

    const res = await api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    })

    return res.data;

}

export async function SingUp(firstname, lastname, email, password) {

    const response = await api.post('/auth/signup', {
        firstname,
        lastname,
        email,
        password,
    });
    const { accessToken, refreshToken } = response.data;
    setToken(accessToken);
    setRefreshToken(refreshToken);
    return response.data;

}