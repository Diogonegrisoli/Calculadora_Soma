import React, { useState } from "react";
import { Text, View, TextInput, StyleSheet, TouchableOpacity} from "react-native";

const Entrada = function({entrada1, entrada2, setEntrada1, setEntrada2}){

    const [resultado, setResultado] = useState("");
    
        const somar = function(){
            const n1 = parseFloat(entrada1) || 0;
            const n2 = parseFloat(entrada2) || 0;
            setResultado(n1 + n2)
        };
    
        const limpar = function(){
            setResultado("")
            setEntrada1("")
            setEntrada2("")
        }

    return (
        <View style = {styles.caixa}>
            <TextInput style = {styles.input} placeholder="Digite o primeiro número..." value={entrada1} onChangeText={setEntrada1}></TextInput> 
            <TextInput style = {styles.input} placeholder="Digite o segundo número..." value={entrada2} onChangeText={setEntrada2}></TextInput>
            
            <View style={styles.linha}>              
                <TouchableOpacity style = {styles.botao} onPress={somar}>
                    <Text style = {styles.textoBotao}>Somar</Text>
                </TouchableOpacity>  
                
                <TouchableOpacity style = {[styles.botao, {backgroundColor: "red"}]} onPress={limpar}>
                    <Text style = {styles.textoBotao}>Limpar</Text>
                </TouchableOpacity>  
            </View>
           
            <Text style = {styles.resultado}>Resultado: {resultado}</Text>
        </View>      
    ) 
}

const styles = StyleSheet.create({
    caixa: {
        margin: 10,
        alignItems: "center",
        fontSize: 18  
    },
    input: {
        borderWidth: 1,
        margin: 5,
        padding: 10
    },
    botao: {
        margin: 10,
        backgroundColor: "blue",
        padding: 10,
        borderRadius: 3
    },
    linha: {
        flexDirection: "row",
        gap: 10
    },
    textoBotao: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
    },
    resultado: {
        marginTop: 10,
        fontSize: 18,
        fontWeight: "bold"
    }
});

export default Entrada;