import { api } from "./axios";
import type { ApiResponse } from "./client";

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
  experience?: string;
  workMode?: string;
  preferredLocation?: string;
  skills?: string;
}

export interface UpdateProfilePayload {
  phone: string;
  location: string;
  headline: string;
  bio: string;
  experience?: string;
  workMode?: string;
  preferredLocation?: string;
  skills?: string;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
}

export interface ProfileResponse {
  success: boolean;
  data: ProfileData;
}

export const getProfile = async (): Promise<ProfileData> => {
  const response = await api.get<ApiResponse<ProfileData>>("/profile");

  return response.data.data as ProfileData;
};

export const updateProfile = async (
  data: UpdateProfilePayload,
): Promise<ProfileData> => {
  const response = await api.patch<ApiResponse<ProfileData>>("/profile", data);

  return response.data.data as ProfileData;
};
