declare module 'claude-code' {
  interface PluginState {
    'usage-bar': {
      isMinimized: boolean
      lang: 'auto' | 'de' | 'en'
      showContext: boolean
      resetMode: 'time' | 'countdown'
      warnAt: 0 | 80 | 90 | 95
      useColors: boolean
      effortChoice: string
      isModelOpen: boolean
      isSessionOpen: boolean
      isSettingsOpen: boolean
    }
  }
}
