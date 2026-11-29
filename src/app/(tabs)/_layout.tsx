import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { TabBar } from '../../components/TabBar';
import { useStore } from '../../state/store';

/** Home · Pets · Themes are the three visible tabs; the rest are screens that keep the tab bar. */
export default function TabsLayout() {
  const { onboarded } = useStore();
  if (!onboarded) return <Redirect href="/welcome" />;
  return (
    <Tabs tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: '#E4D2FC' } }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="pets" />
      <Tabs.Screen name="themes" />
      <Tabs.Screen name="moods" />
      <Tabs.Screen name="charging" />
      <Tabs.Screen name="collection" />
      <Tabs.Screen name="widgets" />
    </Tabs>
  );
}
