// backend/models/Complaint.js

const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  // Complaint Details
  description: {
    type: String,
    required: true
  },

  // Link to Registered Citizen (Optional, for guest reports vs logged in)
  citizenId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Citizen',
    default: null
  },


  // Citizen Details (provided by the user)
  citizenName: {
    type: String,
    required: true
  },

  // Image URL (Stores the path from the Multer local storage)
  photoUrl: {
    type: String,
    default: null // Can be null if the citizen does not upload a photo
  },

  // Auto-Classification and Status
  departmentTag: {
    type: String,
    required: true,
    // Expanded Enum for better classification
    enum: [
      'Road',
      'Electricity',
      'Water',
      'Sanitation',
      'Drainage',
      'Medical',
      'Education',
      'Transport',
      'Environment',
      'General',
      'Other'
    ]
  },

  // Priority Level (Critical = Emergency)
  priority: {
    type: String,
    enum: ['Normal', 'High', 'Critical'],
    default: 'Normal'
  },

  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Rejected'],
    default: 'Pending'
  },

  // Feedback from Municipality to Citizen (e.g., "Address unclear")
  resolutionNote: {
    type: String,
    default: null
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
});

// Export the model so it can be used in backend/routes/complaints.js
module.exports = mongoose.model('Complaint', ComplaintSchema);