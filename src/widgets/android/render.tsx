import React from 'react';
import { FlexWidget, ImageWidget, TextWidget, type WidgetInfo } from 'react-native-android-widget';
import { petById } from '../../data/pets';
import { themeById, widgetColors, colors } from '../../theme/tokens';
import type { WidgetSnapshot } from '../../services/snapshot';

const FONT_HEADING = 'Fredoka_700Bold';
const FONT_BODY = 'Nunito_700Bold';

function Battery({ level, accent }: { level: number; accent: string }) {
  return (
    <FlexWidget style={{ flexDirection: 'row', alignItems: 'center' }}>
      <FlexWidget
        style={{ width: 32, height: 17, borderRadius: 4, borderWidth: 2.5, borderColor: colors.ink as `#${string}`, padding: 2 }}
      >
        <FlexWidget style={{ height: 'match_parent', width: Math.max(2, Math.round((level / 100) * 23)), borderRadius: 1, backgroundColor: accent as `#${string}` }} />
      </FlexWidget>
      <FlexWidget style={{ width: 3, height: 7, borderTopRightRadius: 2, borderBottomRightRadius: 2, backgroundColor: colors.ink as `#${string}` }} />
    </FlexWidget>
  );
}

function Small({ s }: { s: WidgetSnapshot }) {
  const pet = petById(s.petId);
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{ height: 'match_parent', width: 'match_parent', borderRadius: 28, backgroundColor: '#FFFFFFE0', padding: 10, justifyContent: 'space-between' }}
    >
      <FlexWidget style={{ width: 'match_parent', alignItems: 'center' }}>
        <ImageWidget image={pet.poses(s.mood) as number} imageWidth={92} imageHeight={62} />
      </FlexWidget>
      <FlexWidget style={{ width: 'match_parent', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <TextWidget text={`${s.level}%`} style={{ fontFamily: FONT_HEADING, fontSize: 30, color: colors.ink }} />
        <Battery level={s.level} accent={colors.energy} />
      </FlexWidget>
    </FlexWidget>
  );
}

function Medium({ s, width }: { s: WidgetSnapshot; width: number }) {
  const pet = petById(s.petId);
  const theme = themeById(s.themeId);
  const barW = Math.max(40, width - 150 - 36);
  const fillW = Math.max(6, Math.round((s.level / 100) * barW));
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{ height: 'match_parent', width: 'match_parent', borderRadius: 28, backgroundColor: '#FFFFFFE0', flexDirection: 'row', alignItems: 'center' }}
    >
      <FlexWidget style={{ width: 140, height: 'match_parent', justifyContent: 'center', alignItems: 'center' }}>
        <ImageWidget image={pet.poses(s.mood) as number} imageWidth={120} imageHeight={76} />
      </FlexWidget>
      <FlexWidget style={{ flex: 1, paddingRight: 16 }}>
        <TextWidget text="VoltPuff" style={{ fontFamily: FONT_BODY, fontSize: 13, color: widgetColors.title }} />
        <TextWidget text={`${s.level}%${s.charging ? ' ⚡' : ''}`} style={{ fontFamily: FONT_HEADING, fontSize: 38, color: widgetColors.value }} />
        <FlexWidget style={{ width: barW, height: 8, borderRadius: 4, backgroundColor: widgetColors.track, marginVertical: 4 }}>
          <FlexWidget
            style={{ width: fillW, height: 8, borderRadius: 4, backgroundGradient: { from: theme.widgetBar[0] as `#${string}`, to: theme.widgetBar[1] as `#${string}`, orientation: 'LEFT_RIGHT' } }}
          />
        </FlexWidget>
        <TextWidget text={s.moodText} style={{ fontFamily: FONT_BODY, fontSize: 13, color: widgetColors.sub }} />
      </FlexWidget>
    </FlexWidget>
  );
}

export function renderVoltPuffWidget(name: 'VoltPuffSmall' | 'VoltPuffMedium', s: WidgetSnapshot, info: WidgetInfo) {
  return name === 'VoltPuffSmall' ? <Small s={s} /> : <Medium s={s} width={info.width} />;
}
