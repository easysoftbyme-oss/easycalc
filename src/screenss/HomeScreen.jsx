import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { Subtitle } from 'iconsax-react-nativejs'

const HomeScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Text style={styles. logo}>Mini Dünya</Text>

      <Text style={styles. logo}>Eğlence ve öğrenme zamanı!</Text>

      <Image source={{uri:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Rainbow-diagram-ROYGBIV.svg/1280px-Rainbow-diagram-ROYGBIV.svg.png?utm_source=tr.wikipedia.org&utm_campaign=index&utm_content=thumbnail'}} style={styles. image}/>

      <View style={styles.card}>
        <Text style={styles.welcome}>Merhaba Küçük Kaşif!</Text>

        <Text style={styles.description}>Hayvanları tanımaya ve eğlenceli sorular çözemeye hazır mısın?</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={()=>navigation.navigate('Animals')}>Hadi başlayalım!</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Öğrenmek çok eğlenceli!</Text>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
container:{
  flex:1,
  backgroundColor:'#FFEEDD',
  alignItems:'center',
  justifyContent:'center',
  padding:'20'
},
logo:{
  fontSize:32,
  fontWeight:'bold',
  color:'#9900ff'
},
subtitle:{
  fontSize:16,
  color:'#999',
  marginTop:8,
  marginBottom:22
},
  image:{
    width:'100%',
    borderRadius:32,
    height:250
  },
  card:{
    backgroundColor:'white',
    width:'100%',
    padding:22,
    borderRadius:32,
    marginTop:20,
    alignItems:'center',
    elevation:4 
  },
  welcome:{
    fontSize:22,
    fontWeight:'bold',
    textAlign:'center',
    color:'#90f',
    textAlign:'center'
  },
  description:{
    fontSize:15,
    fontWeight:'bold',
    textAlign:'center',
    marginVertical:18,
    lineHeight:23
  },
  button:{
    backgroundColor:'#90f',
    padding:16,
    borderRadius:32,
    width:'100%',
    alignItems:'center'
  },
  buttonText:{
    color:'white',
    fontSize:18,
    fontWeight:'bold'
  },
  footer:{
    marginTop:20,
    color:'#777',
    fontSize:15
  }
})