import { requestWidgetUpdate } from 'react-native-android-widget';
import { renderVoltPuffWidget } from '../widgets/android/render';
import type { WidgetSnapshot } from './snapshot';

export async function syncWidgets(s: WidgetSnapshot) {
  for (const widgetName of ['VoltPuffSmall', 'VoltPuffMedium'] as const) {
    try {
      await requestWidgetUpdate({
        widgetName,
        renderWidget: (info) => renderVoltPuffWidget(widgetName, s, info),
        widgetNotFound: () => {},
      });
    } catch {
      /* widget module not linked (Expo Go) */
    }
  }
}
