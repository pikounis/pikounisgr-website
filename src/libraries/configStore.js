import { configureStore } from '@reduxjs/toolkit';

// Redux Toolkit's configureStore (Redux 5 deprecates createStore). It sets up the Redux
// DevTools extension itself. Thunks are off and the serializability check is disabled
// because notification actions can carry callbacks; the old store had neither.
const configStore = (rootReducer, initialState, middlewares) => configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        thunk: false,
        serializableCheck: false,
    }).concat(middlewares),
});

export default configStore;
