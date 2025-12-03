import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../store';
import '../global.css';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Movies' }} />
          <Stack.Screen name="add" options={{ title: 'Add Movie' }} />
          <Stack.Screen name="edit/[id]" options={{ title: 'Edit Movie' }} />
        </Stack>
      </PersistGate>
    </Provider>
  );
}
