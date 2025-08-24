import React, { useEffect } from 'react'
import { Provider } from 'app/provider'
import { RootStackScreen } from 'navigation/src/navigators'
import BootSplash from 'react-native-bootsplash'

export default function App() {
  useEffect(() => {
    const init = async () => {
      // You can perform any initialization tasks here
      // For example: loading fonts, checking auth state, etc.
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate loading
    }

    init().finally(async () => {
      await BootSplash.hide({ fade: true })
      console.log('BootSplash has been hidden successfully')
    })
  }, [])

  return (
    <Provider>
      <RootStackScreen />
    </Provider>
  )
}
