import { StyleSheet, Text, View , TouchableOpacity, Image} from 'react-native'
import React, {useState} from 'react'
// import LinearGradient from "react-native-linear-gradient";
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from 'react-native/Libraries/NewAppScreen';

// const MathCalculator = () => {
//   return (
    // <View style={styles.container}>
    //     {/* =============Header================ */}
    //     <View style={styles.header}>
    //         <TouchableOpacity style={{}}>
    //         <Text style={styles.backbutton}>-</Text>
    //         </TouchableOpacity>
    //     </View>
    //   <Text>MathCalculator</Text>
    // </View>
  
//    "7", "8", "9", "4", "5", "6", "1", "2", "3", "Clear", "0", "⌫" 
    const MathCalculator = () => {
        const cal = [{
            uid : 1,
            status : '7',
        },
       {
            uid : 2,
            status : '8',
        },
       {
            uid : 3,
            status : '9',
        },
       {
            uid : 4,
            status : '4',
        },
        {
            uid : 5,
            status : '5',
        },
        {
            uid : 6,
            status : '6',
        },
        {
            uid : 7,
            status : '1',
        },
        {
            uid : 8,
            status : '2',
        },
        {
            uid : 9,
            status : '3',
        },
        {
            uid : 10,
            status : 'Clear',
        },
        {
            uid : 11,
            status : '0',
        },
        {
            uid : 12,
            status : '⌫',
        },
      
    ];
      const [input, setInput] = useState("");
    
      const handlePress = (value) => {
        setInput(input + value);
      };
    
      const handleClear = () => {
        setInput("");
      };
    
      const handleDelete = () => {
        setInput(input.slice(0, -1));
      };
    
      return (
        <View style={styles.container}>
          {/* Header */}
          <View style={{backgroundColor:'#rgb(15,23,42)', width:350, flex:1,alignItems:'center', marginBottom:10}}>
          <View style={styles.header}>
            <View style={{backgroundColor:'#ffff', alignItems:'center', justifyContent:'center', alignSelf:'center', borderRadius:5}}>
            <TouchableOpacity>
              {/* <Text style={styles.backbutton}>⬅</Text> */}
              <Image style={{width:20, height:20, left:3 }} resizeMode='contain' source={(require('../assets/Icons/arrow.png'))}></Image>
            </TouchableOpacity>
            </View>
            <View style={{flexDirection:'row', alignItems:'center'}}>
            <Image style={{width:17, height:17, left:3 }} resizeMode='contain' source={(require('../assets/Icons/win.png'))}></Image>

            {/* <Text style={styles.score}>🏆 0</Text> */}
            <Text style={styles.score}> 0</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.pause}>⏸</Text>
            </TouchableOpacity>
          </View>
    
          {/* Question */}
         
          <Text style={styles.questions}>CORRECT ANSWER</Text>
          <View style={{flexDirection:'row',  width:160, paddingHorizontal:0 ,justifyContent:'flex-end', marginTop:20,
}}>
    <View style={{ 
           alignItems:'center',justifyContent
          :'center',alignSelf:'center',
         backgroundColor:'#1e2739', borderRadius:10,}}>
          <Text style={styles.equations1}>? </Text>
          </View>
          <Text style={styles.equations}>* 5 = 45</Text>
          </View>
    
          {/* Keypad */}
          <View style={styles.keypad}>
            {/* {cal.map( */}
            {cal.map(
              (item, index) => (
                <TouchableOpacity
                  key={index}
                  style={
                    (item.uid == 10 || item.uid == 12 ? styles.button1 :
                    styles.button)
                }
                  onPress={() => {
                    if (item === "Clear") handleClear();
                    else if (item === "⌫") handleDelete();
                    else handlePress(item);
                  }}
                >
                  {/* <LinearGradient */}
                  <View

                    // colors={item === "Clear" || item === "⌫" ? ["#222", "#111"] : ["#6a5acd", "#836FFF"]}
                    style={[
                        styles.gradient,{backgroundColor:(item.uid == 10 || item.uid == 12 ? "rgb(30,41,59)" : 
                            // "#6a5acd"
                           " rgb(117,136,242)"
                        )}]}
                  >
                    <Text style={(item.uid == 10 || item.uid == 10  ? styles.buttonText1 : styles.buttonText)}>{item.status}</Text>
                    </View>
                  {/* </LinearGradient> */}
                  <LinearGradient start={{x: 0, y: 0}} end={{x: 1, y: 0}} colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.linearGradient}>
  <Text style={styles.buttonText}>
    Sign in with Facebook
  </Text>
</LinearGradient>
                </TouchableOpacity>
              )
            )}
          </View>
        </View>
        </View>
      );
    };
    

export default MathCalculator

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'black',
        // backgroundColor:'#rgb(15,23,42)',
        alignItems:'center', paddingTop:20
        // justifyContent:'center',
        // alignSelf:'center'
    },
    header:{
        flexDirection:'row',
        alignItems:'center', alignSelf:'center', justifyContent:'space-between',
        width:350, paddingHorizontal:10,
        marginBottom:20,
        padding:10,
        backgroundColor:'#rgb(30,41,59)', 
    },
    backbutton :{
        color:'#ffff',
        fontSize:24
    },
    score:{
        color:'#ffff',
        fontSize:14, marginLeft:5
    },
    pause:{
        color:'#ffff',
        fontSize:18
    },
    questions:{
        color:'#ffff',
        fontSize:18,
        fontWeight:'bold',
        marginBottom:10
    },
    equations:{
        color:'#ffff',
        fontSize:20,
        fontWeight:'500', marginLeft:7
        // marginBottom:20, 
        // alignItems:'flex-end',justifyContent:'flex-end',alignSelf:'flex-end',
        // backgroundColor:'red', 
        // width:200, paddingHorizontal:5
    },
    equations1:{
        color:'#ffff',
        fontSize:20,
        fontWeight:'500',
        // marginBottom:20, 
        textAlign:'center',
        
         width:25, 
        //  height:25
        //   paddingHorizontal:5
    },
    keypad:{
        flexDirection:'row',
        flexWrap:'wrap',
        justifyContent:'center',
        width:350, paddingHorizontal:10, marginTop:'32%'
    },
    button:{
        // width:350,
        paddingHorizontal:10,
        margin:7,
        aspectRatio:1,
        borderRadius:10, 
        backgroundColor:'rgb(117,136,242)'
        // backgroundColor:'rgb(99,110,250)'
    },
    button1:{
        // width:350,
        paddingHorizontal:10,
        margin:7,
        aspectRatio:1,
        borderRadius:10, backgroundColor:'#rgb(30,41,59)'
    },
    gradient:{
        flex:1, 
        justifyContent:'center',
        alignItems:'center',
        marginBottom:10, 
        // backgroundColor:"#6a5acd",
        // , "#836FFF"' 
    },
    buttonText :{
        color:'#ffff',
        fontSize:17,
    },
    buttonText1 :{
        color:'#ffff',
        fontSize:14,
    },

})