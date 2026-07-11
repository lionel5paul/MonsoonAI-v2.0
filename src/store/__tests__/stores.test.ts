import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../authStore';
import { useThemeStore } from '../themeStore';
import { useLanguageStore } from '../languageStore';

describe('useAuthStore State Management', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      session: {
        isAuthenticated: true,
        role: 'citizen',
        email: 'citizen@monsoon.ai',
        name: 'Alex Mercer',
      },
    });
  });

  it('initializes with default pre-authenticated citizen session', () => {
    const state = useAuthStore.getState();
    expect(state.session.isAuthenticated).toBe(true);
    expect(state.session.role).toBe('citizen');
  });

  it('performs login successfully', () => {
    const { login } = useAuthStore.getState();
    login('officer', 'officer@test.com', 'Test Officer');
    
    const state = useAuthStore.getState();
    expect(state.session.isAuthenticated).toBe(true);
    expect(state.session.role).toBe('officer');
    expect(state.session.email).toBe('officer@test.com');
    expect(state.session.name).toBe('Test Officer');
    
    expect(JSON.parse(localStorage.getItem('monsoon-session') || '{}')).toEqual({
      isAuthenticated: true,
      role: 'officer',
      email: 'officer@test.com',
      name: 'Test Officer',
    });
  });

  it('performs logout successfully', () => {
    const { logout } = useAuthStore.getState();
    logout();

    const state = useAuthStore.getState();
    expect(state.session.isAuthenticated).toBe(false);
    expect(state.session.role).toBe('public');
  });

  it('toggles user roles correctly', () => {
    const { toggleRole } = useAuthStore.getState();
    
    // Starts as citizen
    toggleRole();
    let state = useAuthStore.getState();
    expect(state.session.role).toBe('officer');
    expect(state.session.email).toBe('officer@monsoon.ai');

    // Toggle back
    toggleRole();
    state = useAuthStore.getState();
    expect(state.session.role).toBe('citizen');
    expect(state.session.email).toBe('citizen@monsoon.ai');
  });
});

describe('useThemeStore State Management', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('toggles theme between light and dark', () => {
    const { toggleTheme } = useThemeStore.getState();
    
    const initialTheme = useThemeStore.getState().theme;
    toggleTheme();
    
    const nextTheme = useThemeStore.getState().theme;
    expect(nextTheme).not.toBe(initialTheme);
    expect(localStorage.getItem('monsoon-theme')).toBe(nextTheme);

    toggleTheme();
    expect(useThemeStore.getState().theme).toBe(initialTheme);
  });

  it('sets theme explicitly', () => {
    const { setTheme } = useThemeStore.getState();
    setTheme('dark');
    expect(useThemeStore.getState().theme).toBe('dark');
    expect(localStorage.getItem('monsoon-theme')).toBe('dark');

    setTheme('light');
    expect(useThemeStore.getState().theme).toBe('light');
    expect(localStorage.getItem('monsoon-theme')).toBe('light');
  });
});

describe('useLanguageStore and Translations', () => {
  it('translates keys properly in multiple languages', () => {
    const { setLanguage, t } = useLanguageStore.getState();
    
    setLanguage('en');
    expect(t('appName')).toBe('MonsoonAI');

    setLanguage('hi');
    expect(t('appName')).toBe('मानसूनएआई (MonsoonAI)');

    setLanguage('mr');
    expect(t('appName')).toBe('मॉन्सूनएआय (MonsoonAI)');
  });
});
