const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Trator = db.define('trator', {
    codTrator: {
        type: DataTypes.INTEGER,    
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    marca: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    porte: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    anoFab: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precoFinal: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    precoCusto: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
},{
    timestamps: false
})

module.exports = Trator