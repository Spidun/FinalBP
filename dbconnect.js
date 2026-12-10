
const fs = require('fs')
const path = require('path')
const { MongoClient } = require('mongodb')

const configPath = path.join(__dirname, 'secrets', 'mongodb.json')
const uri = process.env.MONGODB_URI ||
    (fs.existsSync(configPath) ? require(configPath).uri : 'mongodb://127.0.0.1:27017')
const client = new MongoClient(uri)

const getCollection = async (dbName, collectionName) => {
    await client.connect()
    return client.db(dbName).collection(collectionName)
}

module.exports = { getCollection }