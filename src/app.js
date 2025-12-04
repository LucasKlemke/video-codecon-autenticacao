import express from "express";
import { authController } from "./controllers/authController.js";



const app = express();


app.use(express.json());

app.listen(3000, () => {
  console.log(`http://localhost:3000`)
})

app.post('/api/register', async (req, res) => {
  const body = await req.body
  console.log('body', body)
  const result = await authController.register(req, res, body);

  res.send('REGISTER')
})

app.post('/api/login', (req, res) => {
  res.send('LOGIN')
})

app.post('/api/logout', (req, res) => {
  res.send('LOGOUT')
})

app.post('/api/refresh', (req, res) => {
  res.send('REFRESH')
})

app.post('/api/me', (req, res) => {
  res.send('ME')
})

export { app}