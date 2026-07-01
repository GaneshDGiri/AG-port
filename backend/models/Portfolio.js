const mongoose = require('mongoose');

const PortfolioSchema = new mongoose.Schema({
  hero: {
    name: { type: String, default: '' },
    roles: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    resumeViewLink: { type: String, default: '' },
    resumeDownloadLink: { type: String, default: '' },
    resumeDriveLink: { type: String, default: '' },
    otherSupportLink: { type: String, default: '' },
  },
  about: {
    bio: { type: String, default: '' },
    skills: [{ type: String }],
  },
  education: [{
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    year: { type: String, required: true },
  }],
  projects: [{
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    liveLink: { type: String, default: '' },
    repoLink: { type: String, default: '' },
    technologies: [{ type: String }]
  }],
  contactEmail: { type: String, default: '' },
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
  }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);
