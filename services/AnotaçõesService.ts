import * as Crypto from 'expo-crypto';

import { db } from '@/database/database';
import { Alert } from 'react-native';



export interface Notas {
    id: string;
    titulo: string;
    conteudo: string;
    cor: string;
    categoriaID: string;
    sincronizado: number;
}

export interface Nota {
    id: string
    titulo: string
    conteudo: string
    cor: string
    categoriaID: string
}

export interface Categoria {
    id: string,
    nome: string,
    cor: string,
    sincronizado: number
}

export interface RespostaSincronizada{
    enviados: number
}

export const AnotacoesService = {

    // ================= INSERT, UPDATE E DELETE INFORMAÇÕES NO BANCO ====================

    salvarAnotacoesLocalmente: ( titulo: string, conteudo: string, cor: string): void => {
        try{

            // se o titulo ou conteudo vier vazio
            if(!titulo || titulo.trim() == ''){
                // joga um error para não continuar rodando com o erro
                throw new Error('O titulo não pode ser vazio!')
            }else if(!conteudo || conteudo.trim() == ''){
                throw new Error('O conteudo não pode ser vazio!')
            }

            const idUnico = Crypto.randomUUID()

            // runSync serve para 
            db.runSync(
                `INSERT OR REPLACE INTO notas (id, titulo, conteudo, cor, categoriaID, sincronizado)
                VALUES (?, ?, ?, ?, ?, ?);`,
                [idUnico, titulo, conteudo, cor, 'SemCategoria', 0]
            )
        }catch(error){
            console.log("Error ao fazer o salvamento! ", error)
        }
    },

    editarAnotacoesLocalmente: ( id: string ,titulo: string, conteudo: string, cor: string  ): void =>{
        try{
            console.log("\n\n UPDATE INICIADO! \n\n ID: ", id)
         
            if(!id){
                throw new Error( 'Id Error ao enviar o ID. Está vazio!' )
            }

            db.runSync(
                `UPDATE notas SET titulo=?, conteudo=?, cor=? WHERE id=?;`,
                [titulo, conteudo, cor, id]
            )
        }catch( error ){
            console.log("Error ao fazer o salvamento: ", error)
        }
    },

    deletarNotasPeloId: ( id: string ) : void => {
        try{
            if( !id ){
                throw new Error("Id Errado! Erro ao capturar o ID")
            }

            db.runSync (
                `DELETE FROM notas WHERE id=? `, [ id ] 
            )

        }catch( error ){
            console.log( 'Error ao deletar a nota!', error )
        }
    },

    buscarTodasNotas: (): Notas [] =>{
        try{
            return db.getAllSync<Notas>('SELECT * FROM notas;');
            
        }catch( error ){
            console.log('erro ao buscar as notas:', error)
            return [];
        }
    },

    buscarPorTitulo: (titulo: string): Notas[] => {
        try {
            const resposta = db.getAllSync<Notas>(
                'SELECT * FROM notas WHERE titulo LIKE ?;',
                [`%${titulo}%`]
            );

            return resposta;
        } catch (error) {
            console.log('Erro ao buscar ao filtrar a nota:', error);
            return [];
        }
    },

    buscarPorID: ( id: string ): Notas | null =>{
        try{
            return db.getFirstSync('SELECT * FROM notas WHERE id=?;', [id])
        }catch( error ){
            console.log('Error ao selecionar a nota: ', error)
            return null
        }
    },

    // Adicionar cor pelo ID
    adicionarCor: (id: string, cor: string): void => {
        try{
            if(!id){
                throw new Error("Id Errado! Erro ao capturar o ID")
            }
            db.runSync( 
                `UPDATE notas SET cor=? WHERE id=?;`,
                [cor, id]
            )

            console.log("Cor atualizada com sucesso!\n\n", "ID: ", id, "\nCor: ", cor)
        }catch(error){
            console.log('Error ao adicionar a cor: ', error)
        }
    },


    // ==============   CATEGORIAS  ===================

    criarCategoria: (nome: string, cor: string): void => {
        try{
            if(!nome){
                throw new Error("Nome da categoria é essencial")    
            }

            const retorno = db.getFirstSync(
                ` SELECT nome FROM categorias WHERE nome=?; `,
                [nome]
            )

            if(retorno){
                throw new Error("Nome da categoria ja existente!")
            }

            const idUnico = Crypto.randomUUID()

            db.runSync(
                `INSERT INTO categorias (id, nome, cor, sincronizado) VALUES (?, ?, ?, ?)`,
                [ idUnico, nome, cor, 0 ]
            )

        }catch(error){
            console.log("Erro ao criar a categoria: ", error)
        }
    },

    adicionarCategora: (id: string, categoriaID: string): void => {
        try{
            if(!id || !categoriaID){
                throw new Error("Error!: Falha ao entregar as informações!")
            }

            const retorno1 = db.getFirstSync(
                ` SELECT id FROM categorias WHERE id=? `,
                [ categoriaID ]
            )

            const retorno2 = db.getFirstSync(
                ` SELECT id FROM notas WHERE id=? `,
                [ id ]
            )

            if(!retorno1 || !retorno2){
                throw new Error("Categoria ou nota inexistente!")
            }

            db.runSync(
                `UPDATE notas SET categoriaID=? WHERE id=?;`,
                [ categoriaID,  id]
            )
            console.log("Categoria atrelada com sucesso")
        }catch(error){
            console.log("Error ao adicionar a categoria: ", error)
        }
    },

    buscarTodasCategorias: (): Categoria[] => {
        try{
            const retorno = db.getAllSync<Categoria>(
                `SELECT * FROM categorias`
            )
            return retorno
        }catch(error){
            console.log("Error ao buscar as categorias", error)
            return []
        }
    },

    buscarTituloCategorias: ( titulo: string ): Categoria[] => {
        try{
            const retorno = db.getAllSync<Categoria>(
                `SELECT * FROM categorias WHERE titulo LIKE ?`,
                [ `%${titulo}%` ]
            )

            return retorno
        }catch(error){
            console.log("Erro ao fazer a pesquisa da categoria: ", error)
            return []
        }
    },

    tamanhoDeNotasEmCat: (id: string): any => {
        try{

            const notas = db.getAllSync(
                `SELECT * FROM notas WHERE categoriaID=?`,
                [id]
            )

            const tamanho = []

            for(const nota of notas){
                tamanho.push(nota)
            }
            
            const total = tamanho.length

            return total
        }catch(error){
            console.log("Erro ao buscar a quantidade de categoria", error)
            return null
        }
    },

    todasNotasIDCategoria: (id: string) : Notas [] => {
        try{
            
            return db.getAllSync<Notas>(
                `SELECT * FROM notas WHERE categoriaID=?`,
                [id]
            )

        }catch(error){
            console.log("Error ao retornar as notas pela categoria!: ", error)
            return []
        }
    },


    deletarCategoriaID: (id: string): void =>{
        try{
            if(!id) {
                throw new Error("Error!: Falha ao entregar as informações!")
            }

            const retorno = db.getFirstSync(
                `SELECT id FROM categoria WHERE id=? `,
                [ id ]
            )

            if(!retorno){
                throw new Error("Categoria inexistente")
            }

            db.runSync(
                ` DELETE FROM categorias WHERE id=? `,
                [ id ]
            )

        }catch(error){
            console.log("Error ao deletar a categoria: ", error)
        }
    },

    buscarCatIdNota: (id: string): Categoria | null => {
        try {
            const retorno = db.getFirstSync<Nota>(
                `SELECT * FROM notas WHERE id=?`,
                [ id ]
            );

            // Se a nota não existir ou não tiver uma categoria atrelada, interrompe
            if (!retorno || !retorno.categoriaID) {
                return null;
            }

            // Pega exatamente a chave da categoria (sem JSON.stringify)
            const idCat = retorno.categoriaID;
            console.log("RETORNO: ", idCat)

            const retorno2 = db.getFirstSync<Categoria>(
                `SELECT * FROM categorias WHERE id=?`,
                [ idCat ]
            );
            
            
            if (!retorno2) {
                Alert.alert("Sem Categoria", "Nenhuma categoria foi encontrada com esse ID!");
                return null;
            }

            return retorno2;

        } catch (error) {
            console.log("Erro buscarCatIdNota:", error);
            return null;
        }
    },

    // ========== SINCRONIZAÇÃO COM O BANCO DE DADOS  DE FORA ==============
    enviarSincronizado: (): Nota [] =>{
        try{
            const notas = db.getAllSync<Nota>(
                `SELECT * FROM notas`
            )
            Alert.alert("Notas salvas localmente")
            return notas
        }catch(error){
            console.log('Error: ', error)
            return []
        }
    },

    salvarSincronizado: (notas: any[]): void => {
        try {
            const notasBanco = db.getAllSync<any>(`SELECT * FROM notas`);

            for (const nota of notas) {
                const igual = notasBanco.find((n) => n.id === nota.id);

                if (!igual) {
                    db.runSync(
                        `INSERT INTO notas (id, titulo, conteudo, cor, categoriaID, sincronizado) 
                        VALUES (?, ?, ?, ?, ?, ?);`,
                        [
                            nota.id,
                            nota.titulo,
                            nota.conteudo,
                            nota.cor,
                            nota.categoriaid, // Direto da API
                            1
                        ]
                    );
                } else if (
                    nota.titulo !== igual.titulo ||
                    nota.conteudo !== igual.conteudo ||
                    nota.cor !== igual.cor ||
                    nota.categoriaid !== igual.categoriaID
                ) {
                    db.runSync(
                        `UPDATE notas SET titulo=?, conteudo=?, cor=?, categoriaID=? WHERE id=?`,
                        [
                            nota.titulo,
                            nota.conteudo,
                            nota.cor,
                            nota.categoriaid, // Direto da API
                            nota.id
                        ]
                    );
                }
            }
            Alert.alert("Sincronização feita com sucesso!");
        } catch (error) {
            console.log('error: ', error);
        }
    },
    excluirBancoCat: (): void => {
        try{
            db.execSync(
                ` DROP TABLE notas `
            )
        }catch(error){
            console.log("Error ao deletar o banco", error)
        }
    }
}




