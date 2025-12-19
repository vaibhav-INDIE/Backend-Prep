const express = require('express') // Import express old style
const app = express()
const port = 8000




app.get('/', (req, res) => {
    res.send('This is Home Page')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
