  import { StyleSheet, Text, View } from 'react-native'
  import { Link } from 'expo-router'
  const Home = () => {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>The Number 1 </Text>
        <Text style={{marginTop: 10, marginBottom: 30}}>
            Reading List App
        </Text>
        <View style={styles.card}>
            <Text>Hello, this is a card</Text>
        </View>
        <View>
          <Link style={styles.link} href="/about">
            About Page
          </Link>
           <Link style={styles.link} href="/contact">
            Contact Page
          </Link>
        </View>
      </View> 
      
    )
  }
  
  export default Home
  
  const styles = StyleSheet.create({
    container: { 
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 30
    },
    card: {
        backgroundColor: '#eee',
        padding: 20,
        borderRadius: 5,
        boxShadow: '4px 4px rgba(0, 0, 0, 0.1)',
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1,
    }
  })