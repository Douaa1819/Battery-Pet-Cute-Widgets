import { Alert, Platform } from 'react-native';

/** Android: ask the launcher to pin the widget. iOS: widgets are added from the home screen, so explain how. */
export async function addWidgetToHomeScreen(which: 'VoltPuffSmall' | 'VoltPuffMedium' = 'VoltPuffMedium') {
  if (Platform.OS === 'android') {
    try {
      const { requestPinWidget } = require('react-native-android-widget');
      const ok = await requestPinWidget({ widgetName: which });
      if (ok) return;
    } catch {
      /* fall through to instructions */
    }
    Alert.alert('Add the widget', 'Long-press an empty spot on your home screen, tap Widgets, then pick VoltPuff.');
  } else {
    Alert.alert('Add the widget', 'Touch and hold your home screen (or lock screen), tap the + button, then choose VoltPuff.');
  }
}
