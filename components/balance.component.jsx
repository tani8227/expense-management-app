import React from "react";
import { useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";





const Balance = ({ balance }) => {
    return (
        <>
            <View style={styles.showBalanceWrapper}>
                <Text style={[styles.textStyle, styles.showBalance]}>
                    {`$${balance}`} 
                </Text>
            </View>
        </>
    )
}



const styles = StyleSheet.create(
    {
        showBalanceWrapper:
        {
            width: Dimensions.get('screen').width - 20,
            height: Dimensions.get('screen').height - 620,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        },
        showBalance:
        {
            width: Dimensions.get('screen').width - 80,
            height: 40,
            backgroundColor: 'grey',
            textAlign: "right",
            textAlignVertical: 'center',
            borderRadius: 40,
            paddingEnd: 10,
        },
        textStyle:
        {
            color:"white",
            fontSize:18,
        }
    });


export default Balance;