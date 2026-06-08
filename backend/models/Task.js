import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
  },
  completed: {
    type: Boolean,
    default: false,
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

taskSchema.pre('validate', function(next) {
  if (!this.user && this.userId) {
    this.user = this.userId;
  }

  if (!this.userId && this.user) {
    this.userId = this.user;
  }

  if (this.isModified('completed') || !this.status) {
    this.status = this.completed ? 'completed' : 'pending';
  } else if (this.isModified('status')) {
    this.completed = this.status === 'completed';
  }

  next();
});

const Task = mongoose.model('Task', taskSchema);

export default Task;
