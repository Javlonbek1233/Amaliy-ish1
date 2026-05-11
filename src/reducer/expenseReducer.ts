import { ExpenseState, ExpenseAction } from '../types';

export const initialState: ExpenseState = {
  expenses: JSON.parse(localStorage.getItem('expenses') || '[]'),
  darkMode: localStorage.getItem('darkMode') === 'true',
  isLoading: false,
  error: null,
};

export function expenseReducer(state: ExpenseState, action: ExpenseAction): ExpenseState {
  let newState: ExpenseState;

  switch (action.type) {
    case 'ADD_EXPENSE':
      newState = {
        ...state,
        expenses: [action.payload, ...state.expenses],
      };
      break;
    case 'EDIT_EXPENSE':
      newState = {
        ...state,
        expenses: state.expenses.map((e) => (e.id === action.payload.id ? action.payload : e)),
      };
      break;
    case 'DELETE_EXPENSE':
      newState = {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload),
      };
      break;
    case 'SET_EXPENSES':
      newState = {
        ...state,
        expenses: action.payload,
      };
      break;
    case 'TOGGLE_DARK_MODE':
      newState = {
        ...state,
        darkMode: !state.darkMode,
      };
      localStorage.setItem('darkMode', String(newState.darkMode));
      break;
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }

  localStorage.setItem('expenses', JSON.stringify(newState.expenses));
  return newState;
}
