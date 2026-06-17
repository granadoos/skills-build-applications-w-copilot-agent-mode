import express from 'express'
import mongoose from 'mongoose'
import workoutRoutes from './routes/workoutRoutes'

const app = express()
const port = process.env.PORT ? Number(process.env.PORT) : 8000
const mongoUri = process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/octofit-tracker'

app.use(express.json())
app.use('/api/workouts', workoutRoutes)

mongoose.connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  })
