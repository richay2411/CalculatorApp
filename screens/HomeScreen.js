import React from 'react';
import { View, Button } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
};

export default HomeScreen;





// import React from 'react';
// import { View, Text, Button, Pressable, StyleSheet } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const HomeScreen = ({}) => {
//   const navigation = useNavigation();

//   // function HomeScreen({ navigation }: {navigation: {navigate:Function}}) {

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Home Screen</Text>
//       <Button title="Go to Details" 
//       onPress={() => navigation.navigate('ProfileScreen')}
//     // onPress={() =>  navigation.navigate('StackNavigator', { screen: 'ProfileScreen' })}
//     // onPress={() =>  navigation.navigate('HomeScreen', { screen: 'ProfileScreen' })
//   // }

//        />
//         {/* <Pressable
//                             style={({pressd})=>[
//                             {backgroundColor:pressd
//                                 ? 'rgb(210,230,255)':
//                                     "red"
                            
//                             },{ margin:10}
//                         ]}
//                         onPress={()=>{
//                           navigation.jumpTo("ProfileScreen")
//                         }}
//                         >
//                             <Text style={{}}>Register</Text>

//                         </Pressable> */}
//     </View>
//   );
// };

// export default HomeScreen;
// const styles = StyleSheet.create({
//   body:{
//       flex:1,
      
//   },
//   tile:{
//       margin:5,
//       backgroundColor:"red",
//       borderRadius:10,
//       height:200,
  
//   },
//   register:{
//       justifyContent:"center"
//   },
//   registerButton:{
//       padding:15,
//       textAlign:"center",
//       width:100,
//       height:50,
//       borderRadius:10,
//       backgroundColor:"green",
//       fontWeight:"bold",
//       color:"black",
//   }
// })





// const HomeScreen = ({navigation}) => {
//     return (
//       <Button
//         title="Go to Jane's profile"
//         onPress={() =>
//             navigation.navigate()
//         //   navigation.navigate('Profile', {name: 'Jane'})
//         }
//       />
//     );
//   };
//   const ProfileScreen = ({navigation, route}) => {
//     return <Text>This is {route.params.name}'s profile</Text>;
//   };