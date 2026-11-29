import 'expo-router/entry';
import { Platform } from 'react-native';

// Android home-screen widgets render through a headless JS task.
if (Platform.OS === 'android') {
  const { registerWidgetTaskHandler } = require('react-native-android-widget');
  const { widgetTaskHandler } = require('./src/widgets/android/task-handler');
  registerWidgetTaskHandler(widgetTaskHandler);
}
