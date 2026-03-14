import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { EventType } from '@/interfaces/eventInterfaces';

interface StoreInitialState {
  eventData: EventType[];
}

const initialState: StoreInitialState = {
  eventData: []
};

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    storeEventsData(state, action: PayloadAction<EventType[]>) {
      state.eventData = action.payload;
    },

    addEvent(state, action: PayloadAction<EventType>) {
      state.eventData.push(action.payload);
    },

    updateEvent(state, action: PayloadAction<EventType>) {
      const { id, title, description, date, time, location } = action.payload;
      const matchedEvent = state.eventData.find((event) => event.id === id);
      const updatedValues = {
        title,
        description,
        date,
        time,
        location
      };

      if (matchedEvent) Object.assign(matchedEvent, updatedValues);
    },

    clearEventsData(state) {
      state.eventData = [];
    }
  }
});

export const { storeEventsData, addEvent, updateEvent, clearEventsData } = eventSlice.actions;
export default eventSlice.reducer;
