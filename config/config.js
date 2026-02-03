require('dotenv').config()
module.exports = {
    PORT: process.env.PORT || 3000,
    KEY: process.env.KEY,
    dburi:process.env.dburi
}