const initialState = {
  records: [],
  loading: false,
  error: null,
  user_info: {},
  currentDay: null,
  recordDetail: null,
  users: [],
  user_edit: {},
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_API_START":
      return { ...state, loading: true };
    case "FETCH_API_END":
      return { ...state, loading: false };
    case "FETCH_API_ERROR":
      return { ...state, error: action.payload };
    case "FETCH_RECORD":
      return { ...state, records: action.payload };
    case "FETCH_USER_DETAIL":
      return { ...state, user_info: action.payload };
    case "LOGOUT":
      return { ...state, user_info: {} };
    case "FETCH_CURRENT_DAY":
      return { ...state, currentDay: action.payload };
    case "CHECKOUT_SUCCESS":
      return { ...state, checkout: true };
    case "RECORD_DETAIL":
      return { ...state, recordDetail: action.payload };
    case "EMPTY_USER":
      return { ...state, users: [] };
    case "FETCH_ALL_USER":
      return { ...state, users: action.payload };
    case "FETCH_USER_EDIT":
      return { ...state, user_edit: action.payload };
    case "RESET_USER_DETAIL":
      return { ...state, user_edit: {} };
    case "HANDLE_EDIT_USER":
      let { name, value } = action;
      return { ...state, user_edit: { ...state.user_edit, [name]: value } };
    case "HANDLE_EDIT_USER_PROFILE":
      let { nameProfile, valueProfile } = action;
      return {
        ...state,
        user_edit: {
          ...state.user_edit,
          profile: { ...state.user_edit.profile, [nameProfile]: valueProfile },
        },
      };

    default:
      return state;
  }
};

export default rootReducer;
