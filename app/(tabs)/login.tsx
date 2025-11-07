//Tela de login
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '../../src/supabaseClient';
import { normalizeCSSTransitionProperties } from 'react-native-reanimated/lib/typescript/css/native';

export default function App() {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [nome, setNome] = useState('');

    // Novo estado para controlar a mensagem de erro de validação
    const [erroValidacao, setErroValidacao] = useState('');

    const dados = {
        nome: nome,
        telefone: telefone,
        email: email,
        senha: senha
    }

    const validarCampos = () => {
        const camposVazios = Object.values(dados).some(valor => valor.trim() === '');
        return !camposVazios;
    };

    const enviarDados = async () => {
        if (!validarCampos()) {
            setErroValidacao('Por favor, preencha todos os campos antes de enviar.');
            return;
        }

        setErroValidacao('');

        try {
            const { data, error } = await supabase
                .from('login')
                .insert([dados]);

            if (error) {
                console.error("Erro ao inserir dados:", error.message);
                setErroValidacao(`Falha ao cadastrar: ${error.message}`);
                return;
            }

            console.log("Dados inseridos com sucesso!", data);

        } catch (err) {
            console.error("Erro inesperado:", err);
            setErroValidacao("Ocorreu um erro inesperado ao tentar enviar.");
        }
    };

    return (
        <SafeAreaView style={style.container}>

            <Text style={style.titulo}>Login no Sistema</Text>

            {erroValidacao ? (
                <Text style={style.erroMensagem}>
                    {erroValidacao}
                </Text>
            ) : null}

            <TextInput
                style={style.input}
                placeholder='Digite seu nome'
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={style.input}
                placeholder='Digite seu número de telefone'
                value={telefone}
                onChangeText={setTelefone}
            />

            <TextInput
                style={style.input}
                placeholder='Digite seu email'
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={style.input}
                placeholder='Digite sua senha aqui'
                value={senha}
                onChangeText={setSenha}
            />

            <TouchableOpacity style={style.botao} onPress={enviarDados}>
                Cadastrar
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const style = StyleSheet.create({

    container: {
        display: 'flex',
        lineHeight: 40
    },

    titulo: {
        fontSize: 20,
        height: 50,
        textAlign: 'center',
        color: 'white',
        marginTop: 50
    },

    input: {
        fontSize: 15,
        width: '100%',
        height: 45,
        backgroundColor: '#fff',
        color: '#000',
        padding: 5,
        marginBottom: 10,
        textAlign: 'center'
    },

    botao: {
        backgroundColor: '#aaa',
        borderRadius: 50,
        width: '80%',
        textAlign: 'center',
        margin: 'auto',
        marginVertical: 25
    },

    erroMensagem: {
        color: 'red',
        marginBottom: 15,
        fontWeight: '600',
        textAlign: 'center',
    }
})