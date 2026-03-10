import React from "react";
import { useState } from "react";
import { View, Text, StyleSheet, Modal, Dimensions, TextInput, Button, ScrollView } from "react-native";
import ScrollDate from "./ScrollDate.component.jsx";
import ExpenseModal from "./expenseModal.component.jsx";
import MainModal from "./mainModal.component.jsx";
import Balance from "./balance.component.jsx";



const Home = ({ balance, categories, categoryName, setCategoriesData, getCategoriesData, setCategoriesDataFromExpenseModal, handleMainModal, showMainModal, setShowMainModa, handleDate, handleExpenseModal, handlePageNavigation, showExpenseModal, idx, setShowExpneseModal, setIdx, showModal, setShowModal }) => {

    console.log(categories);
    const [category, setCategory] = useState(
        {
            categoryName: "",
        });

    function handleChange(name, value) {
        setCategory((prev) => (
            {
                ...prev,
                [name]: value
            }));
    }
    function handleSubmit() {
        category.totalExpenseAmount = [];
        setCategoriesData(category)
        getCategoriesData();
        setShowModal(false);
    }

console.log(categories);
    return (
        <View style={{ backgroundColor: "#0e0c0c48" }}>

            <ScrollDate handleDate={handleDate} />
            <MainModal handleMainModal={handleMainModal} showMainModal={showMainModal} setShowMainModa={setShowMainModa} setCategoriesDataFromExpenseModal={setCategoriesDataFromExpenseModal} setCategoriesData={setCategoriesData} categories={categories} idx={idx} categoryName={categoryName} />
            <ExpenseModal setShowExpneseModal={setShowExpneseModal} toggle={showExpenseModal} setCategoriesDataFromExpenseModal={setCategoriesDataFromExpenseModal} categories={categories} idx={idx} categoryName={categoryName} />
            <Modal transparent={true} visible={showModal} >
                <View style={styles.modalViewWrapper}>
                    <View style={styles.modalContentWrapper}>
                        <TextInput onChangeText={(value) => handleChange('categoryName', value)} style={styles.textInputStyle} placeholder="enter category name" />
                        <Button onPress={() => setShowModal(false)} title="cancel" />
                        <Button onPress={handleSubmit} title="save" />
                    </View>
                </View>
            </Modal>

            <View style={{ backgroundColor: "#0e0c0c48", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", }}>
                <View style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "center", height: Dimensions.get('screen').height - 175, }}>

                    <Balance balance={balance} />

                    <View style={styles.createCatergotyWrapper}>
                        <View style={styles.createCatergoty}>
                            <Text style={{ color: "white", fontSize: 18 }}>create new category</Text>
                            <Text onPress={() => setShowModal(true)} style={{ color: "white", fontSize: 30 }}>+</Text>
                        </View>
                    </View>
                    <ScrollView style={{ backgroundColor: "#cacaca4d", height: 80, }}>
                        {categories && categories.length > 0 && categories.map((ele, index) => (
                            <View key={index} style={{ width: Dimensions.get('screen').width - 80, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10 }}>
                                <Text onPress={() => handlePageNavigation('Category', ele.categoryName, ele.totalExpenseAmount, index)} style={{ color: "white" }} >{ele.categoryName}</Text>
                                <Text style={{ color: "white" }} >{ele.totalExpenseAmount.length > 0 && ele.totalExpenseAmount.reduce((acc, curVal) => { return Number(Number(acc) + Number(curVal.expenseAmount)) }, 0)}</Text>
                                <Text onPress={() => handleExpenseModal(true, index, ele.categoryName)} style={{ color: "white", fontSize: 30 }}>+</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>
                <View style={styles.addCategoryBtnWrapper}>
                    <Text onPress={()=>handleMainModal(true)} style={[styles.textStyle, styles.textSize, styles.addCategoryBtn]}>+</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create(
    {
        createCatergotyWrapper:
        {
            backgroundColor: "transparent"
        },
        createCatergoty:
        {
            display: 'flex',
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            width: Dimensions.get('screen').width,
        },
        textStyle:
        {
            color: 'white',
        },
        textSize:
        {
            fontSize: 35,
        },
        addCategoryBtnWrapper:
        {
            display: 'flex',
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            width: Dimensions.get('screen').width - 50,
            height: 70,
        },
        addCategoryBtn:
        {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#cacaca4d",
            width: 50,
            textAlign: "center",
            borderRadius: 50,
        },
        modalViewWrapper:
        {
            flex: 1,
            justifyContent: "center",
            padding: 20,
            backgroundColor: "#000000cc"
        },
        modalContentWrapper:
        {
            backgroundColor: "white",
            padding: 20,
            elevation: 5,
            gap: 5,
        },
        textInputStyle:
        {
            borderWidth: 2,
            borderColor: "grey",
            color: "black"
        }
    });


export default Home;