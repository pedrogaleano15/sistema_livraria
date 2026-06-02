//acessar bibliotecas utlizadas
//acessar as variaveis de ambiente(.env)
import 'dotenv/config'

//conexao com o PostgreSQL
import pg from 'pg';

//criar uma variavel local de conexao
//pool de conexao = intermediario entre o banco e a aplicacao

const {Pool} = pg;

export class databasepostgreesql{
    //criar uma variavel auxiliar
    #pool = new Pool({
        host: process.env.DB_host,
        port: process.env.DB_port,
        user: process.env.DB_user,
        password: process.env.DB_password,
        database: process.env.DB_database
    })

async list(){
    const result = await this.#pool.query("select * FROM books");

    //retorno os resultados encontrados
    return result.rows;
}
//INSERT
async create(book){
    await this.#pool.query(
        'INSERT INTO books(title, author, year, category) VALUES($1, $2, $3, $4)', 
        [book.title, book.author, book.year, book.category]
      );
    }
//UPDATE
//DELETE
}