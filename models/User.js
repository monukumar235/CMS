import { DataTypes } from 'sequelize';
import {connection} from '../config/db.js';


export const User = connection.define('User',{
    id :{
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    userName :{
        type : DataTypes.STRING,
        allowNull : false
    },
    email :{
        type : DataTypes.STRING,
        unique : true,
        allowNull : false
    },
    phoneNumber :{
        type : DataTypes.STRING,
        allowNull : false
    },
    message : {
        type : DataTypes.TEXT,
        allowNull : false
    }
},{
    tableName : 'users',
    timestamps : true
});