import { useEffect, useReducer } from "react";

type User = {
  id: number;
  name: string;
};
type State = {
  users: User[];
  isLoading: boolean;
  error: string | null;
};

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: User[] }
  | { type: "FETCH_ERROR"; payload: string };

const initialState: State = {
  users: [],
  isLoading: false,
  error: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        isLoading: false,
        users: action.payload,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
}

export default function Users() {
  //   const [users, setUsers] = useState<User[]>([]);
  //   const [isLoading, setIsLoading] = useState(false);
  //   const [error, setError] = useState<string | null>(null);
  const [state, dispatch] = useReducer(reducer, initialState);

  //   const { users, isLoading, error } = state;

  async function fetchUsers() {
    try {
      //   setIsLoading(true);
      //   setError(null);
      dispatch({ type: "FETCH_START" });

      const res = await fetch("https://jsonplaceholder.typicod.com/users");
      const data = await res.json();

      dispatch({ type: "FETCH_SUCCESS", payload: data });

      //   setUsers(data);
    } catch (err) {
      //   setError("Something went wrong");
      dispatch({ type: "FETCH_ERROR", payload: "Something Went Wrong!" });
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  if (state.isLoading) return <p>Loading...</p>;
  if (state.error) return <p>{state.error}</p>;

  return (
    <div>
      {state.users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
      <button onClick={fetchUsers}>Retry</button>
    </div>
  );
}
