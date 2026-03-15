import type { EventType } from '@/interfaces/eventInterfaces';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

interface InitialState {
  eventData: EventType[];
}

const initialState: InitialState = {
  eventData: []
};

/**
 * Redux slice responsible for managing event data in the global store.
 *
 * Provides reducers for storing, adding, updating, and clearing events.
 */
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
      state.eventData = state.eventData.map((event) =>
        event.id === action.payload.id ? action.payload : event
      );
    },

    clearEventsData(state) {
      state.eventData = [];
    }
  }
});

export const { storeEventsData, addEvent, updateEvent, clearEventsData } = eventSlice.actions;
export default eventSlice.reducer;
