const app =require('express')()
const port = 8080
const swaggerUi = require('swagger-ui-express')
const yamljs = require('ymaljs')
const swaggerDocument = yamljs.load('./docs/swagger.yaml')
const games =
    [
        {id: 1, name: "Witcher 3", price: 29.99},
        {id: 2, name: "Cyberpunk 2077", price: 59.99},
        {id: 3, name: "Minecraft", price: 26.99}
    ]
app.get('/games', (req, res) => {
    res.send(games)
})
app.get('/games/:id', (req, res) => {
    if(typeof games[req.params.id -1] === 'undefined'){
        res.status(404).send('No such game')
    }
    res.send(games[req.params.id - 1])
})
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})