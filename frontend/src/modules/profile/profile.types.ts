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

export interface ProfileState {
  profile: ProfileData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  isError: boolean;
  error: string | null;
}
