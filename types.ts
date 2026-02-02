import { LucideIcon } from 'lucide-react';

export interface Shortcut {
  id: string;
  title: string;
  url: string;
  iconName: string; // Storing generic name to map to icons later
}

export interface Note {
  id: string;
  content: string;
  createdAt: number;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface WeatherData {
  temperature: number;
  code: number;
}

export interface BatteryManager extends EventTarget {
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
  level: number;
  onchargingchange: EventListenerOrEventListenerObject | null;
  onchargingtimechange: EventListenerOrEventListenerObject | null;
  ondischargingtimechange: EventListenerOrEventListenerObject | null;
  onlevelchange: EventListenerOrEventListenerObject | null;
}

export interface NavigatorWithBattery extends Navigator {
  getBattery?: () => Promise<BatteryManager>;
  connection?: {
    effectiveType: string;
    downlink: number;
    rtt: number;
    saveData: boolean;
  };
}

export enum Tab {
  JSON = 'JSON',
  BASE64 = 'Base64',
  UUID = 'UUID',
  REGEX = 'Regex',
  AI = 'AI Assistant'
}

export interface AppSettings {
  userName: string;
  widgetsEnabled: boolean;
  themeColor: string;
}
