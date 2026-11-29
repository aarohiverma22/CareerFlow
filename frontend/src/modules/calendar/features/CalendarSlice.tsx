import { createSlice } from "@reduxjs/toolkit";
import { fetchCalendarEvents } from "./CalendarThunk";
import type { CalendarEvent } from "./CalendarThunk";

interface CalendarState {
  events: CalendarEvent[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CalendarState = {
  events: [],
  status: "idle",
  error: null,
};

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCalendarEvents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchCalendarEvents.fulfilled, (state, action) => {
        state.events = action.payload;
        state.status = "succeeded";
        state.error = null;
      })

      .addCase(fetchCalendarEvents.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error?.message ?? "Unable to fetch calendar events.";
      });
  },
});

export default calendarSlice.reducer;
