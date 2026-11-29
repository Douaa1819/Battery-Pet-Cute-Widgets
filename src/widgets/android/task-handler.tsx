import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { readSnapshot } from '../../services/snapshot';
import { renderVoltPuffWidget } from './render';

/** Runs headlessly whenever Android adds / refreshes / resizes a VoltPuff widget. */
export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const name = props.widgetInfo.widgetName as 'VoltPuffSmall' | 'VoltPuffMedium';
  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED':
      props.renderWidget(renderVoltPuffWidget(name, await readSnapshot(), props.widgetInfo));
      break;
    default:
      break;
  }
}
