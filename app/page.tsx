"use client"

import React from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from '../src/store/store'
import App from '../src/App'

export default function SyntheticV0PageForDeployment() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div className="flex items-center justify-center h-screen">Loading...</div>} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  )
}