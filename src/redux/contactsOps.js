import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

// Kendi MockAPI URL'inizi buraya ekleyin
axios.defaults.baseURL = "https://6963e4422d146d9f58d4a5b1.mockapi.io";

export const fetchContacts = createAsyncThunk(
  "contacts/fetchAll",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get("/contacts");
      return response.data; // Başarılıysa veriyi döndür
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message); // Hatayı yakala
    }
  }
);

export const addContact = createAsyncThunk(
  "contacts/addContact",
  async (newContact, thunkAPI) => {
    try {
      const response = await axios.post("/contacts", newContact);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteContact = createAsyncThunk(
  "contacts/deleteContact",
  async (contactId, thunkAPI) => {
    try {
      const response = await axios.delete(`/contacts/${contactId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);