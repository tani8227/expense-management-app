import React from 'react';
import { useState, useEffect } from 'react';
import Home from "./components/home.component.jsx";
import Category from './components/category.component.jsx';
import { View, StatusBar, Dimensions, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';


const App = () => {

  const [balance, setBalance] = useState(0);
  const [page, setPage] = useState('Home');
  const [showExpenseModal, setShowExpneseModal] = useState(false);
  const [showMainModal, setShowMainModal] = useState(false);
  const [idx, setIdx] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [category, setCategory] = useState(null);
  const [categoryName, setCategoryName] = useState(null);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [month, setMonth] = useState();
  const [year, setYear] = useState();
  const [date, setDate] = useState();
  const [categories, setCategories] = useState([
    {
      categoryName: "home",
      totalExpenseAmount: []
    }]);
  const [updatedCategories, setUpdatedCategories] = useState();

  useEffect(() => {
    getCategoriesData();
  }, []);

  async function setCategoriesData(data) {
    try {
      console.log("data", data)
      const updated = [...categories, data];
      setCategories(updated);
      await AsyncStorage.setItem('categories', JSON.stringify(updated));
      console.log("categories added successfully");
    } catch (error) {
      console.log("error in addting categories", error);
    }
  }

  async function getCategoriesData() {
    try {
      const res = await AsyncStorage.getItem('categories');
      if (res) {
        setCategories(JSON.parse(res));
        setUpdatedCategories(JSON.parse(res))
        calculateBalance(JSON.parse(res));
      }
      console.log("res", JSON.parse(res))
    } catch (error) {
      console.log("error in getting categories", error);
    }
  }

  async function setCategoriesDataFromExpenseModal(data) {
    try {
      console.log("coming from expense modal:", data)
      setCategories(data);
      calculateBalance(data)
      await AsyncStorage.setItem('categories', JSON.stringify(data));
      console.log("categories added successfully");
    } catch (error) {
      console.log("error in addting categories", error);
    }
  }

  function calculateBalance(expenses) {
    let newExpense = [];
    console.log("cal: ", expenses);
    for (let ele of expenses) {
      newExpense.push([...ele.totalExpenseAmount]);
    }
    const flatExpenses = newExpense.flat();
    console.log(flatExpenses);
    const curBalance = flatExpenses.reduce((acc, curVal) => { return Number(Number(acc) + Number(curVal.expenseAmount)) }, 0);
    console.log("balance:", curBalance);
    setBalance(curBalance);
  }

  function handleExpenseModal(boolean, id, categoryName) {
    console.log(boolean, id);
    setCategoryName(categoryName);
    setShowExpneseModal(boolean),
      setIdx(id)
  }

  function handleMainModal(toggle) {
    setShowMainModal(toggle)
  }



  function handlePageNavigation(page, categoryName, category, index) {
    console.log("page:", page, category);
    setCategory(category);
    setCategoryName(categoryName);
    setPage(page);
    setCategoryIndex(index);
  }

  function handleDate(customDate) {
    console.log(customDate);
    setDate(customDate.split(" ")[2]);
    setMonth(customDate.split(" ")[1]);
    setYear(customDate.split(" ")[3]);
    filterCatcategories(customDate.split(" ")[2], customDate.split(" ")[1], customDate.split(" ")[3]);

  }

  function filterCatcategories(date, month, year) {
    const newCategories = [];
    for (let ele of updatedCategories) {
      let obj = {};
      obj.categoryName = ele.categoryName;
      const filterData = ele.totalExpenseAmount.filter((e) => (e.expenseCurDate == date && e.expenseCurMonth == month && e.expenseCurYear == year));
      obj.totalExpenseAmount = filterData;
      console.log("filterData", obj, filterData);
      newCategories.push(obj)
      setCategory(filterData);
    }

    console.log("newCategories", newCategories);
    setCategories([...newCategories]);
    calculateBalance(newCategories);
  }

  console.log("updated categories data", categories)

  return (
    <View style={{ backgroundColor: "#0e0c0c48", height: Dimensions.get('screen').height }}>
      <SafeAreaView >
        <StatusBar backgroundColor={'#0000009a'} />
      </SafeAreaView>
      {page == 'Home' && <Home handleDate={handleDate} balance={balance} categories={categories} categoryName={categoryName} setCategoriesData={setCategoriesData} getCategoriesData={getCategoriesData} setCategoriesDataFromExpenseModal={setCategoriesDataFromExpenseModal} handleMainModal={handleMainModal} showMainModal={showMainModal} setShowMainModal={setShowMainModal} handlePageNavigation={handlePageNavigation} setIdx={setIdx} showExpenseModal={showExpenseModal} idx={idx} setShowExpneseModal={setShowExpneseModal} showModal={showModal} setShowModal={setShowModal} handleExpenseModal={handleExpenseModal} />}
      {page == 'Category' && <Category handleDate={handleDate} categoryIndex={categoryIndex} categoryName={categoryName} category={category} balance={balance} categories={categories} setCategoriesData={setCategoriesData} getCategoriesData={getCategoriesData} setCategoriesDataFromExpenseModal={setCategoriesDataFromExpenseModal} handlePageNavigation={handlePageNavigation} setIdx={setIdx} idx={idx} showExpenseModal={showExpenseModal} setShowExpneseModal={setShowExpneseModal} showModal={showModal} setShowModal={setShowModal} handleExpenseModal={handleExpenseModal} />}
    </View>
  );
}

export default App;
