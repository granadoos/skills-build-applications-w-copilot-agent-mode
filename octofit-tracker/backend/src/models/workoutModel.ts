import mongoose from 'mongoose'

const workoutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: { type: Number, required: true },
  calories: { type: Number, required: true },
  date: { type: Date, default: Date.now }
})

const Workout = mongoose.model('Workout', workoutSchema)
export default Workout
