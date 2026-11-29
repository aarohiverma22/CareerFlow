import { apiRequest } from "./client";

export interface ProfileData {
  _id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  headline: string;
  bio: string;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfilePayload {
  phone: string;
  location: string;
  headline: string;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
}

export const getProfile = () =>
  apiRequest<{ success: boolean; data: ProfileData }>("/profile");

export const updateProfile = (data: UpdateProfilePayload) =>
  apiRequest<{ success: boolean; data: ProfileData }>("/profile", {
    method: "PATCH",
    body: data,
  });
