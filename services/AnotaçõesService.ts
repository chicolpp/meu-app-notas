import * as Crypto from 'expo-crypto';

import { db } from '@/database/database';



export interface Notas {
    id: string;
    titulo: string;
    conteudo: string;
    cor: string;
    sincronizado: number;
}

export interface Nota {
    id: string
    titulo: string
    conteudo: string
    cor: string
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
                `INSERT OR REPLACE INTO notas (id, titulo, conteudo, cor, sincronizado)
                VALUES (?, ?, ?, ?, ?);`,
                [idUnico, titulo, conteudo, cor, 0]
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
            console.log('Error ao adicionar a cor', error)
        }
    },
    // ========= BUSCAR NOTAS ==========
    buscarTodasNotas: (): Notas [] =>{
        try{
            return db.getAllSync<Notas>('SELECT * FROM notas;');
            
        }catch( error ){
            console.log('erro ao buscar as notas:', error)
            return [];
        }
    },

    buscarPorTitulo: ( titulo: string ): Notas | null =>{
        try{
            return db.getFirstSync('SELECT * FROM notas WHERE titulo=?;', [titulo])
        }catch( error ){
            console.log('Erro ao buscar ao filtrar a nota: ', error)
            return null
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


    // ========== SINCRONIZAÇÃO COM O BANCO DE DADOS  DE FORA ==============
    enviarSincronizado: (): Nota [] =>{
        try{
            const notas = db.getAllSync<Nota>(
                `SELECT * FROM notas`
            )

            return notas
        }catch(error){
            console.log('Error: ', error)
            return []
        }
    },

    salvarSincronizado: (notas: Nota[]): void => {
        try{
            for(const nota of notas){

                const existe = db.getFirstSync(
                    'SELECT id FROM notas WHERE id=?',
                    [nota.id]
                )

                if(!existe){
                    db.runSync(
                        `INSERT INTO notas (id, titulo, conteudo, cor, sincronizado) 
                        VALUES (?, ?, ?, ?, ?);`,
                        [
                            nota.id,
                            nota.titulo,
                            nota.conteudo,
                            nota.cor,
                            1
                        ]
                    )
                }
            }
        }catch(error){
            console.log('error: ', error)
        }
    }    
}




