import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from "react";

import Root from "./Root";

 
const  Index = ()=> {
  const stack = createNativeStackNavigator();

 
  return (
    <NavigationContainer   >
     
   <Root/>

   
    </NavigationContainer>
  );
}
export default Index;
