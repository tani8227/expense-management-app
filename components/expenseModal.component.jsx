import React, { useState } from "react";
import { View, Text, Modal, TextInput, Button, StyleSheet } from "react-native";



const ExpenseModal = ({ toggle, setShowExpneseModal, categories, setCategoriesDataFromExpenseModal, idx, categoryName }) => {

    const [expenseDate, setExpenseDate] = useState(new Date().toDateString());

    const [expenseData, setExpenseData] = useState(
        {
            expenseCategoryName: "",
            expenseAmount: 0,
            expenseCurMonth: expenseDate.split(" ")[1],
            expenseCurDate: expenseDate.split(" ")[2],
            expenseCurYear: expenseDate.split(" ")[3],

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

        const filterData = categories.filter((ele, index) => idx == index);
        filterData[0].totalExpenseAmount.push(expenseData);
        for (let i in categories) {
            if (idx == i) {
                console.log(categories[i], filterData[0]);
                categories[i] = filterData[0];
            }
        }

        setCategoriesDataFromExpenseModal(categories);
        setShowExpneseModal(false);
    }

    return (
        <Modal transparent={true} visible={toggle}>
            <View style={styles.modalWrapper}>
                <View style={styles.modalView}>
                    <Text style={styles.categoryHeading}> {categoryName} </Text>
                    <TextInput onChangeText={(val) => handleChange('expenseCategoryName', val)} style={styles.inputTextStyle} placeholder="Enter The Expense Category " />
                    <TextInput onChangeText={(val) => handleChange('expenseAmount', val)} style={styles.inputTextStyle} placeholder="Enter The Expense Amount  " />
                    <Button onPress={() => setShowExpneseModal(false)} title="Cancel" />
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
            gap: 10
        },
        inputTextStyle:
        {
            color: "black",
            borderWidth: 2,
            borderColor: "grey"
        },
        categoryHeading:
        {
            fontSize: 20,
            textAlign: "center",
            padding: 10,
            backgroundColor: "grey",
            textTransform: "uppercase"
        }
    })


export default ExpenseModal;