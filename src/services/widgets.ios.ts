import { ExtensionStorage } from '@bacons/apple-targets';
import type { WidgetSnapshot } from './snapshot';

export const APP_GROUP = 'group.com.voltpuff.app';
const storage = new ExtensionStorage(APP_GROUP);

/** Writes the snapshot into the shared App Group and asks WidgetKit to reload. */
export async function syncWidgets(s: WidgetSnapshot) {
  try {
    storage.set('voltpuff.snapshot', JSON.stringify(s));
    ExtensionStorage.reloadWidget();
  } catch {
    /* running without the widget extension (Expo Go) */
  }
}
