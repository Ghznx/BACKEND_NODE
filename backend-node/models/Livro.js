import { DataTypes } from "sequelize"

import { sequelize } from "../database.js"

export const Livro = sequelize.define('Livros', {
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    anoPublicacao: DataTypes.INTEGER
}, {tablename: 'livros'})