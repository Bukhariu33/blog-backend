const {Client} = require('pg')

const connection = new Client({
    host:'127.0.0.1',
    user:'postgres',
    port:5432,
    password:'uzair123',
    database:'blog'
})


// connection.connect().then(()=>console.log('connected'))

module.exports = connection;