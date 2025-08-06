import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Import slices
import authSlice from './slices/authSlice'
import appSlice from './slices/appSlice'
import bookingSlice from './slices/bookingSlice'

// Import API services
import { authApi } from './api/authApi' // TODO: Uncomment when implementing real backend
import { bookingApi } from './api/bookingApi'

// Persist configuration
const persistConfig = {
  key: 'hazwaste-mobile',
  storage,
  whitelist: ['auth', 'booking', 'app'], // Only persist these slices
  blacklist: [] // Don't persist UI state
}

const rootReducer = {
  // API slices - TODO: Uncomment when implementing real backend
  [authApi.reducerPath]: authApi.reducer, // TODO: Uncomment when implementing real backend
  [bookingApi.reducerPath]: bookingApi.reducer,
  
  // Regular slices
  auth: persistReducer(persistConfig, authSlice),
  app: appSlice,
  booking: bookingSlice,
}

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      authApi.middleware, // TODO: Uncomment when implementing real backend
      bookingApi.middleware
    ),
})

export const persistor = persistStore(store)

// Enable RTK Query refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
