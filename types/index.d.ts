declare module 'claude-code' {
  interface PluginState {
    'usage-bar': {
      isMinimized: boolean
      lang: 'auto' | 'de' | 'en'
      showSignature: boolean
      showContext: boolean
      resetMode: 'time' | 'countdown'
      warnAt: 0 | 80 | 90 | 95
      useColors: boolean
      effortChoice: string
      isModelOpen: boolean
      isSettingsOpen: boolean
    }
  }
}
