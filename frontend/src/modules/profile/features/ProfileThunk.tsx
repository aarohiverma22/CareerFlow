import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_PROFILE_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type { ProfileData, UpdateProfilePayload } from "../../../utils/types/profileTypes";

export const fetchProfile = createRequestThunk<ProfileData, void>(
  "profile/fetchProfile",
  async () => {
    const response = await axiosInstance.get<ApiResponse<ProfileData>>(
      API_PROFILE_PATHS_NEW.base,
    );

    return response.data.data as ProfileData;
  },
);

export const updateProfile = createRequestThunk<ProfileData, UpdateProfilePayload>(
  "profile/updateProfile",
  async (data) => {
    const response = await axiosInstance.patch<ApiResponse<ProfileData>>(
      API_PROFILE_PATHS_NEW.base,
      data,
    );

    return response.data.data as ProfileData;
  },
);
