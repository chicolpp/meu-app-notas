import * as SQLite from 'expo-sqlite';


export const db = SQLite.openDatabaseSync("notasAplication.db")

export function inicializarBanco(){
    try{
        // 
        db.execSync(`
            CREATE TABLE IF NOT EXISTS notas (
                id TEXT PRIMARY KEY NOT NULL,
                titulo TEXT NOT NULL,
                conteudo TEXT NOT NULL,
                cor TEXT NOT NULL,
                categoriaID TEXT NOT NULL,
                sincronizado INTEGER NOT NULL
            );    
            
            CREATE TABLE IF NOT EXISTS categorias (
                id TEXT PRIMARY KEY NOT NULL,
                nome TEXT NOT NULL,
                cor TEXT NOT NULL,
                sincronizado INTEGER NOT NULL
            );

        `)
        console.log("\n\nBANCO CRIADO\n\n")
    }catch(error){
        console.log("error ao inicializar o banco de dados", error)
    }
}