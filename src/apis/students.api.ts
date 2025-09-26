import type { Student } from "../types/student.type";
import { studentsApi } from "./index.api";
import { createAsyncThunk } from "@reduxjs/toolkit";

// get all students API
export const getAllStudents = createAsyncThunk(
  "students/getAllStudents",
  async () => {
    const respone = await studentsApi.get("/students");
    return respone.data;
  }
);

//add student API
export const addStudent = createAsyncThunk(
  "students/addStudent",
  async (student: Student) => {
    const response = await studentsApi.post("/students", student);
    return response.data;
  }
);

// delete student API
export const deleteStudent = createAsyncThunk(
  "students/deleteStudent",
  async (id: string) => {
    await studentsApi.delete(`/students/${id}`);
    return id;
  }
);

// update student API
export const updateStudent = createAsyncThunk(
  "students/updateStudent",
  async (student: Student) => {
    const response = await studentsApi.put(`/students/${student.id}`, student);
    return response.data;
  }
);
