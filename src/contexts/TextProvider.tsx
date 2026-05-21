import {
  createContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

interface State {
  text: string;
  textLimit: number | null;
  excludeSpaces: boolean;
}

type Action =
  | { type: "SET_TEXT"; value: string }
  | { type: "SET_LIMIT"; newLimit: number }
  | { type: "TOGGLE_LIMIT" }
  | { type: "TOGGLE_SPACES" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_TEXT":
      return { ...state, text: action.value };

    case "SET_LIMIT":
      return { ...state, textLimit: action.newLimit };

    case "TOGGLE_LIMIT":
      return state.textLimit
        ? { ...state, textLimit: null }
        : { ...state, textLimit: 100 };

    case "TOGGLE_SPACES":
      return state.excludeSpaces
        ? { ...state, excludeSpaces: false }
        : { ...state, excludeSpaces: true };

    default:
      return state;
  }
};

interface TextContextType {
  state: State;
  dispatch: Dispatch<Action>;
}

export const TextContext = createContext<TextContextType | null>(null);

interface Props {
  children: ReactNode;
}

const TextProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, {
    text: "",
    textLimit: null,
    excludeSpaces: false,
  });

  return (
    <TextContext.Provider value={{ state, dispatch }}>
      {children}
    </TextContext.Provider>
  );
};

export default TextProvider;
