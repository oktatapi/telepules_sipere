import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const City = sequelize.define('cities', {
    name: { type: DataTypes.STRING,  allowNull: false },
    status: { type: DataTypes.STRING,  allowNull: true },
    population: { type: DataTypes.INTEGER,  allowNull: true },
    location: { type: DataTypes.STRING,  allowNull: true }
}, {
    timestamps: true,
    freezeTableName: true
})

export default City
