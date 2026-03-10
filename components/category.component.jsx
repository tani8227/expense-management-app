import React from "react";
import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import Balance from "./balance.component";
import Date from "./ScrollDate.component.jsx";
import ExpenseModal from "./expenseModal.component.jsx";

const Category = ({ categoryName, categoryIndex, category, balance, categories, setCategoriesData, getCategoriesData, setCategoriesDataFromExpenseModal, handleDate, handleExpenseModal, showExpenseModal, setShowExpneseModal, handlePageNavigation, idx }) => {
    const [category_Name, setCategory_Name] = useState(categoryName)
    const [tempCategoty, setTempCategoty] = useState(category)
    useEffect(() => {
        const filterdata = categories.filter((ele) => ele.categoryName == categoryName);
        setTempCategoty(filterdata[0].totalExpenseAmount)
    }, [category])

    console.log("categories:", category, categories, tempCategoty, categoryName);
    return (
        <View style={{ backgroundColor: "#0e0c0c48" }}>
            <Date handleDate={handleDate} />
            <ExpenseModal setShowExpneseModal={setShowExpneseModal} toggle={showExpenseModal} setCategoriesDataFromExpenseModal={setCategoriesDataFromExpenseModal} categories={categories} idx={idx} categoryName={category_Name} />
            <View style={{ backgroundColor: "#0e0c0c48", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", }}>
                <View style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "center", height: Dimensions.get('screen').height - 190, width: 400 }}>
                    <Balance balance={balance} />
                    <ScrollView style={{ backgroundColor: "#cacaca4d", height: 80, marginTop: 20, width: 280 }}>

                        <View style={styles.categoryTittle}>
                            <Text onPress={() => handlePageNavigation('Home')} style={{ color: "white", fontSize: 16, }}>{`${category_Name}`}</Text>
                            <Text style={{ color: "white", fontSize: 16, }}>{"$" + tempCategoty.reduce((acc, curr) => (Number(acc) + Number(curr.expenseAmount)), 0)}</Text>
                        </View>

                        {tempCategoty && tempCategoty.length > 0 && tempCategoty.map((ele, index) => (
                            <View key={index} style={{ width: Dimensions.get('screen').width - 80, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10 }}>
                                <Text style={{ color: "white" }} >{ele.expenseCategoryName}</Text>
                                <Text style={{ color: "white" }} >{ele.expenseAmount}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>
                <View style={styles.addCategoryBtnWrapper}>
                    <Text onPress={() => handlePageNavigation('Home')} style={[styles.textStyle, styles.textSize, styles.addCategoryBtn]}>{`<`}</Text>
                    <Text onPress={() => handleExpenseModal(true, categoryIndex)} style={[styles.textStyle, styles.textSize, styles.addCategoryBtn]}>+</Text>
                </View>
            </View>
        </View>
    )
}


const styles = StyleSheet.create(
    {
        categoryTittle:
        {
            display: 'flex',
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "baseline",
            padding: 10,
            backgroundColor: "#cacaca67",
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
            justifyContent: "space-between",
            alignItems: "center",
            width: Dimensions.get('screen').width - 50,
            height: 85,
            padding: 2,
        },
        addCategoryBtn:
        {
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
            backgroundColor: "#cacaca4d",
            width: 45,
            textAlign: "center",
            borderRadius: 50,
        },
    });

export default Category;