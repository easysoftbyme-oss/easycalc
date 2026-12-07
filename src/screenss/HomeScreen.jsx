import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles. logo}>Mini Dünya</Text>

      <Text style={styles. logo}>Eğlence ve öğrenme zamanı!</Text>

      <Image source={{uri:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Rainbow-diagram-ROYGBIV.svg/1280px-Rainbow-diagram-ROYGBIV.svg.png?utm_source=tr.wikipedia.org&utm_campaign=index&utm_content=thumbnail'}} style={styles. image}/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  image:{
    width:'100%',
    borderRadius:32
  }
})