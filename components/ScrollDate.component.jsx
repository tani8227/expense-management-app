import React, { useState } from 'react'
import { Button, View, ScrollView, Dimensions } from 'react-native'
import DatePicker from 'react-native-date-picker'



const ScrollDate = ({ handleDate }) => {
    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const [month, setMonth] = useState(new Date().toDateString().split(" ")[1]);
    const [year, setYear] = useState(new Date().toDateString().split(" ")[3]);

    function handleFilterDate(val) {
        handleDate(val.toDateString());
        setMonth(val.toDateString().split(" ")[1]);
        setYear(val.toDateString().split(" ")[3]);
    }

    return (
        <>
            <ScrollView horizontal={true} contentContainerStyle={{ padding: 0, margin: 0, width: Dimensions.get("screen").width, display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", backgroundColor: "#0e0c0c48" }}>
                <Button color={"#ffffff41"} title={`${month} ${year}`} onPress={() => setOpen(true)} />
                {/* <Button color={"grey"}  title={`${month} ${year}`} onPress={() => setOpen(true)} />
                <Button color={"grey"}  title={`${month} ${year}`} onPress={() => setOpen(true)} /> */}
            </ScrollView>
            <DatePicker
                modal
                mode='date'
                open={open}
                date={date}
                style={{ padding: 0, margin: 0 }}
                onConfirm={(date) => {
                    setOpen(false)
                    setDate(date)
                    handleFilterDate(date);
                }}
                onCancel={() => {
                    setOpen(false)
                }}
            />
        </>
    )
}

export default ScrollDate;