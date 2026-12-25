import axios from 'axios'

const API_URL = 'http://localhost:8080/api/products'

export function getProducts() {
    return axios.get(API_URL)
}

export function createProduct(product) {
    return axios.post(API_URL, product)
}

export function deleteProduct(id) {
    return axios.delete(`${API_URL}/${id}`)
}

export function updateProduct(id, product) {
    return axios.put(`${API_URL}/${id}`, product)
}