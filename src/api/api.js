import axios from 'axios';
const API_TOKEN = 'Token a85d08400c622b50b18b61e239b9903645297196';

const apiClient = axios.create({
  baseURL: 'https://harf.roshan-ai.ir/api/',
  headers: {
    'Authorization': API_TOKEN,
    'Content-Type': 'application/json',
  },
});


export const getRequests = async () => {
  try {
    const response = await apiClient.get('requests/');
    return response.data; 
  } catch (error) {
    console.error("Error fetching requests:", error);
    throw error; 
  }
};

export const getRequestDetail = async (id) => {
  try {
    const response = await apiClient.get(`requests/${id}/`);
    return response.data; 
  } catch (error) {
    console.error(`Error fetching request detail for id ${id}:`, error);
    throw error;
  }
};


export const deleteRequest = async (id) => {
  try {
    const response = await apiClient.delete(`requests/${id}/`);
    return true;
  } catch (error) {
    console.error(`Error deleting request with id ${id}:`, error);
    throw error;
  }
};


export const transcribeFile = async (mediaUrl) => {
  try {
    const response = await apiClient.post('transcribe_files/', {
      media_urls: [mediaUrl],
    });
    return response.data;
  } catch (error) {
    console.error("Error transcribing file:", error);
    throw error;
  }
};