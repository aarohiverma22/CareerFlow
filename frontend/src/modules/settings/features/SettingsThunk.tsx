import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_SETTINGS_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type { SettingsData } from "../../../utils/types/settingsTypes";

export const fetchSettings = createRequestThunk<SettingsData, void>(
  "settings/fetch",
  async () => {
    const response = await axiosInstance.get<ApiResponse<SettingsData>>(
      API_SETTINGS_PATHS_NEW.base,
    );

    return response.data.data as SettingsData;
  },
);

export const updateSettings = createRequestThunk<
  SettingsData,
  Partial<SettingsData>
>("settings/update", async (data) => {
  const response = await axiosInstance.patch<ApiResponse<SettingsData>>(
    API_SETTINGS_PATHS_NEW.base,
    data,
  );

  return response.data.data as SettingsData;
});
