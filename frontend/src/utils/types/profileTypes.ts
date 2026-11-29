export interface ProfileFormValues {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  experience: string;
  workMode: string;
  preferredLocation: string;
  skills: string;
  bio: string;
  linkedIn: string;
  github: string;
  portfolio: string;
}

export interface ProfileHeaderProps {
  isEditing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export interface Props {
  isEditing: boolean;
}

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

export interface ProfileState {
  profile: ProfileData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  isError: boolean;
  error: string | null;
}
