import React, { useState } from "react";
import { View, Text, Modal, TextInput, Button, StyleSheet } from "react-native";



const MainModal = ({handleMainModal,  showMainModal, setShowMainModal, categories, setCategoriesData, setCategoriesDataFromExpenseModal, idx, categoryName }) => {

    const [expenseDate, setExpenseDate] = useState(new Date().toDateString());
    
  
    const [expenseData, setExpenseData] = useState(
        {
            categoryName: "",
            expenseCategoryName:"",
            expenseAmount: 0,
            expenseCurMonth:expenseDate.split(" ")[1],
            expenseCurDate:expenseDate.split(" ")[2],
            expenseCurYear:expenseDate.split(" ")[3],
        
        });

    function handleChange(name, value) {
        setExpenseData((prev) =>
        ({
            ...prev,
            [name]: value
        }));
        console.table(name, value);
    }

    function handleSubmit() {
        const newObj=
        {
            categoryName:"",
            totalExpenseAmount:[]
        }  
        newObj.categoryName=expenseData.categoryName;
        newObj.totalExpenseAmount.push(
            {
                expenseCategoryName:expenseData.expenseCategoryName,
                expenseAmount:expenseData.expenseAmount,
                expenseCurMonth:expenseData.expenseCurMonth,
                expenseCurYear:expenseData.expenseCurYear,
                expenseCurdate:expenseData.expenseCurDate,
        })
       
        console.log("new obj:", newObj);
        setCategoriesData(newObj);
        handleMainModal(false);
    }

    return (
        <Modal transparent={true} visible={showMainModal}>
            <View style={styles.modalWrapper}>
                <View style={styles.modalView}>
                    <TextInput onChangeText={(val) => handleChange('categoryName', val)} style={styles.inputTextStyle} placeholder="Enter The Category Name" />
                    <TextInput onChangeText={(val) => handleChange('expenseCategoryName', val)} style={styles.inputTextStyle} placeholder="Enter The Expense Category Name" />
                    <TextInput onChangeText={(val) => handleChange('expenseAmount', val)} style={styles.inputTextStyle} placeholder="Enter The Expense Amount  " />
                    <Button onPress={() => handleMainModal(false)} title="Cancel" />
                    <Button onPress={handleSubmit} title="Add" />
                </View>
            </View>
        </Modal>
    )
}


const styles = StyleSheet.create(
    {
        modalWrapper:
        {
            flex: 1,
            justifyContent: "center",
            padding: 10,
            backgroundColor: "#000000cc"
        },
        modalView:
        {
            display: 'flex',
            flexDirection: "column",
            gap: 5,
            backgroundColor: "#fff",
            padding: 10,
            gap:10
        },
        inputTextStyle:
        {
            color: "black",
            borderWidth: 2,
            borderColor: "grey"
        },
        categoryHeading:
        {
            fontSize:20,
            textAlign:"center",
            padding:10,
            backgroundColor:"grey",
            textTransform:"uppercase"
        }
    })


export default MainModal;