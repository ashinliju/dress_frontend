import axiosInstance from "../API/axiosInstance";

export const registerApi=async(reqBody)=>{
    return await axiosInstance.post('/api/register',reqBody,{})
}
export const loginApi=async(reqBody)=>{
    return await axiosInstance.post('/api/login',reqBody,{})
}

export const getCollectionApi=async(reqHeader)=>{
    return await axiosInstance.get('/api/getcollections',{
        headers:reqHeader
    })
}

// admin

export const addcollectionApi=async(reqBody,reqHeader)=>{
    return await axiosInstance.post('/api/admin/add',reqBody,{
        headers:reqHeader
    })
}
