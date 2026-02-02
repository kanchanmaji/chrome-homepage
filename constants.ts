import { Shortcut, AppSettings } from './types';

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', title: 'GitHub', url: 'https://github.com', iconName: 'Github' },
  { id: '2', title: 'StackOverflow', url: 'https://stackoverflow.com', iconName: 'Layers' },
  { id: '3', title: 'ChatGPT', url: 'https://chat.openai.com', iconName: 'MessageSquare' },
  { id: '4', title: 'Gmail', url: 'https://mail.google.com', iconName: 'Mail' },
  { id: '5', title: 'LinkedIn', url: 'https://linkedin.com', iconName: 'Linkedin' },
  { id: '6', title: 'YouTube', url: 'https://youtube.com', iconName: 'Youtube' },
  { id: '7', title: 'LeetCode', url: 'https://leetcode.com', iconName: 'Code' },
  { id: '8', title: 'Vercel', url: 'https://vercel.com', iconName: 'Triangle' },
];

export const QUOTES = [
  { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
  { text: "Fix the cause, not the symptom.", author: "Steve Maguire" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Software is eating the world.", author: "Marc Andreessen" },
  { text: "Every great developer you know got there by solving problems they were unqualified to solve until they actually did it.", author: "Patrick McKenzie" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" }
];

export const DEFAULT_SETTINGS: AppSettings = {
  userName: 'Developer',
  widgetsEnabled: true,
  themeColor: 'blue',
};
