import { apiRequest } from "./client";

export interface ProfileData {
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
}

export const getProfile = (): Promise<ProfileData> =>
  apiRequest<ProfileData>("/profile");

export const updateProfile = (
  data: Partial<Omit<ProfileData, "userId" | "name" | "email">>,
): Promise<ProfileData> =>
  apiRequest<ProfileData>("/profile", {
    method: "PATCH",
    body: data,
  });
