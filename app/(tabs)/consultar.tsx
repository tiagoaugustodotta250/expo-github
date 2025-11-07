//Tela de consultar simplificada
import { useState, useCallback } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";

import { useFocusEffect } from "@react-navigation/native";
import { supabase } from "../../src/supabaseClient";

export default function ConsultaContatos() {

    type Contato = {
        id: number;
        nome: string;
        telefone: string;
        email: string;
        senha: string;
    };

    const [contatos, setContatos] = useState<Contato[]>([]);
    const [carregar, setCarregar] = useState(true);

    const carregarContatos = async () => {
        setCarregar(true);
        const { data, error } = await supabase
            .from("login")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            console.error("Erro ao buscar dados:", error.message);
        } else {
            setContatos(data || []);
        }

        setCarregar(false);

    };

    useFocusEffect(useCallback(() => { carregarContatos(); }, []));

    const gerarItem = ({ item }: { item: Contato }) => (
        <View style={styles.telaCheia}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.telefone}>{item.telefone}</Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.senha}>{item.senha}</Text>
        </View>
    );

    return (
        <View>
            {carregar ? (
                <Text>Carregando...</Text>
            ) : contatos.length === 0 ? (
                <Text>Nenhuma pessoa cadastrada.</Text>
            ) : (
                <FlatList style={styles.container}
                    data={contatos}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={gerarItem}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({

    telaCheia: {
        flex: 1,
        backgroundColor: 'black'
    },

    container: {
        flex: 1,
        marginLeft: 10,
        marginTop: 50,
        width: 360,
        borderWidth: 7,
        borderColor: '#767676ff',
        borderRadius: 30

    },

    nome: {
        fontSize: 20,
        marginLeft: 15,
        color: 'white',
        marginBottom: 2,
        marginTop: 20,
        textAlign: 'center'
    },

    telefone: {
        fontSize: 30,
        marginLeft: 10,
        color: 'white'
    },

    email: {
        color: 'white',
        fontSize: 25,
        marginBottom: 5,
        marginLeft: 35,
        borderBottomWidth: 3,
        borderTopWidth: 3,
    },

    senha: {
        color: 'white',
        fontSize: 15,
        textAlign: 'right',
        marginRight: 25,
        marginBottom: 15
    }

});