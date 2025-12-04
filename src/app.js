import express from "express";



const app = express();

app.use(express.json());

app.listen(3000, () => {
  console.log(`http://localhost:3000`)
})

app.get('/api/register', (req, res) => {

  res.send('REGISTER')
})

app.get('/api/login', (req, res) => {
  res.send('LOGIN')
})

app.get('/api/logout', (req, res) => {
  res.send('LOGOUT')
})

app.get('/api/refresh', (req, res) => {
  res.send('REFRESH')
})

app.get('/api/me', (req, res) => {
  res.send('ME')
})

export { app}