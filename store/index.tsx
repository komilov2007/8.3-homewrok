'use client';

import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

type StudentType = {
  id: number;
  name: string;
  group: string;
  debt: number;
  slug: string[];
};

type DebtState = {
  debtStudents: StudentType[];
};

const initialState: DebtState = {
  debtStudents: [],
};

const debtSlice = createSlice({
  name: 'debt',
  initialState,
  reducers: {
    addDebtStudent: (state, action: PayloadAction<StudentType>) => {
      const exists = state.debtStudents.some(
        (student) => student.id === action.payload.id
      );

      if (!exists && action.payload.debt > 0) {
        state.debtStudents.push(action.payload);
      }
    },
    removeDebtStudent: (state, action: PayloadAction<number>) => {
      state.debtStudents = state.debtStudents.filter(
        (student) => student.id !== action.payload
      );
    },
    clearDebtStudents: (state) => {
      state.debtStudents = [];
    },
  },
});

export const { addDebtStudent, removeDebtStudent, clearDebtStudents } =
  debtSlice.actions;

export const store = configureStore({
  reducer: {
    debt: debtSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
