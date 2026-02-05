import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Attraction = sequelize.define('attractions', {
    description: { type: DataTypes.STRING,  allowNull: false  },
    cityId: { type: DataTypes.INTEGER,  allowNull: false  }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Attraction
