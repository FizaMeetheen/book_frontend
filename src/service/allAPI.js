import commonAPI from "./commonAPI"
import BASEURL from "./serviceURL"


// add Book (method : post)
export const addBookAPI = async (reqBody) => {
    return await commonAPI("POST",`${BASEURL}/books`,reqBody)
}

// display added books / get books (method : get)
export const getBookAPI = async () => {
    return await commonAPI("GET",`${BASEURL}/books`,"")
}

//edit book (method:put)
export const editBookAPI = async (id,reqBody) => {
    return await commonAPI("PUT",`${BASEURL}/books/${id}`,reqBody)
}

//delete book (method:delete)
export const deleteBookAPI = async (id) => {
    return await commonAPI("DELETE",`${BASEURL}/books/${id}`)
}