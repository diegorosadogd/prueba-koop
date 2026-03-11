const fetch = require('node-fetch')

async function handleRequest(req, res) {
  try {
    const response = await fetch('https://prueba-endpoint.onrender.com/random-points')
    if (!response.ok) {
      throw new Error(`Failed to fetch from FastAPI: ${response.statusText}`)
    }
    const data = await response.json()
    res.status(200).json(data)
  } catch (error) {
    res.status(500).send(error.message)
  }
}

module.exports = handleRequest
