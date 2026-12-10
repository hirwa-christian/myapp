import { useColorScheme, View } from 'react-native'
import Colors from '../constants/Colors'

const ThemedViewed = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light
  return (
    <View style={[{ backgroundColor: theme.background }]}>
      <Text>ThemedViewed</Text>
    </View>
  )
}

export default ThemedViewed