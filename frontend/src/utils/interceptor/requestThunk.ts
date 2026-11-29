import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "../../store/store";

interface ThunkConfig {
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: unknown;
}

export const createRequestThunk = <TResponse, TPayload>(
  typePrefix: string,
  requestCreator: (
    arg: TPayload,
    thunkAPI: {
      dispatch: AppDispatch;
      getState: () => RootState;
      rejectWithValue: (value: unknown) => unknown;
    },
  ) => Promise<TResponse>,
) => {
  return createAsyncThunk<TResponse, TPayload, ThunkConfig>(
    typePrefix,
    async (arg, thunkAPI) => {
      return requestCreator(arg, thunkAPI);
    },
  );
};

export default createRequestThunk;
