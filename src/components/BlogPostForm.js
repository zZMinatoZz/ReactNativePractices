import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Button } from "react-native";

const BlogPostForm = ({ onSubmit, initialValues = { title: '', content: '' } }) =>
{
    const [createData, setCreateData] = useState({ title: initialValues.title, content: initialValues.content });
    return (
        <View>
            <Text style={styles.label}>Enter Title: </Text>
            <TextInput style={styles.input} value={createData.title} onChangeText={(newText) => setCreateData({ ...createData, title: newText })} />
            <Text style={styles.label}>Enter Content: </Text>
            <TextInput style={styles.input} value={createData.content} onChangeText={(newText) => setCreateData({ ...createData, content: newText })} />
            <Button onPress={() => onSubmit(createData)} title="Save Blog Post" />
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        fontSize: 18,
        borderWidth: 1,
        borderColor: 'black',
        marginBottom: 15,
        padding: 5,
        margin: 5
    }, label: {
        fontSize: 20,
        marginBottom: 5,
        marginLeft: 5
    }
})

export default BlogPostForm;