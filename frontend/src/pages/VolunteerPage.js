import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { Users, Heart, Clock, MapPin, Mail, Phone, User, Calendar, Home, Briefcase, MessageSquare, Send, CheckCircle } from 'lucide-react';

const VolunteerPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/volunteers`, data);
      toast.success('Volunteer application submitted successfully! We will contact you soon.');
      setIsSubmitted(true);
      reset();
    } catch (error) {
      if (error.response && error.response.status === 400) {
        toast.error('This email is already registered as a volunteer.');
      } else {
        toast.error('Failed to submit application. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const volunteerOpportunities = [
    {
      icon: Users,
      title: 'Teaching & Mentoring',
      description: 'Help girls with their studies, homework, and provide educational guidance.',
      time: '2-4 hours/week',
      location: 'Learning Centers'
    },
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Assist with health camps, nutrition programs, and wellness activities.',
      time: '4-6 hours/month',
      location: 'Community Centers'
    },
    {
      icon: Briefcase,
      title: 'Skill Training',
      description: 'Teach vocational skills, digital literacy, or life skills workshops.',
      time: '3-5 hours/week',
      location: 'Training Centers'
    },
    {
      icon: Calendar,
      title: 'Event Management',
      description: 'Help organize community events, awareness programs, and fundraising activities.',
      time: 'Flexible',
      location: 'Various Locations'
    }
  ];

  const requirements = [
    'Age 18+ years',
    'Commitment of at least 3 months',
    'Basic English communication skills',
    'Passion for girl child empowerment',
    'Background verification clearance',
    'Available for orientation training'
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 pt-20">
        <motion.div
          className="bg-white p-8 rounded-2xl card-shadow text-center max-w-md mx-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
            Application Submitted!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in volunteering with us. We'll review your application and contact you within 3-5 business days.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="btn-primary w-full"
          >
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-secondary-600 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1564149/pexels-photo-1564149.jpeg"
            alt="Volunteers"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Join Our <span className="text-yellow-300">Volunteer Family</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Make a difference in the lives of girls who dream of a better tomorrow. 
              Your time and skills can transform communities and create lasting change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Volunteer <span className="gradient-text">Opportunities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose how you'd like to contribute and make an impact in the lives of girls
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {volunteerOpportunities.map((opportunity, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl card-shadow group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4">
                  <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-3 rounded-lg inline-block group-hover:scale-110 transition-transform duration-300">
                    <opportunity.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">
                  {opportunity.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {opportunity.description}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-500">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{opportunity.time}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{opportunity.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              className="mb-12 lg:mb-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Volunteer <span className="gradient-text">Requirements</span>
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We welcome passionate individuals who are committed to making a positive impact. 
                Here's what we look for in our volunteers:
              </p>
              <ul className="space-y-3">
                {requirements.map((requirement, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>{requirement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1522543558187-768b6df7c25c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjb21tdW5pdHl8ZW58MHx8fHwxNzU0MTk4MzI4fDA&ixlib=rb-4.1.0&q=85"
                alt="Community support"
                className="rounded-2xl shadow-2xl w-full object-cover h-96"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Volunteer Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Volunteer <span className="gradient-text">Application Form</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to make a difference? Fill out this form and join our mission to empower girls.
            </p>
          </div>

          <motion.div
            className="bg-white rounded-2xl card-shadow p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">
                    <User className="h-4 w-4 inline mr-2" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter your full name"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter your email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email address'
                      }
                    })}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Enter your phone number"
                    {...register('phone', { required: 'Phone number is required' })}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Age *
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Enter your age"
                    min="18"
                    max="80"
                    {...register('age', {
                      required: 'Age is required',
                      min: { value: 18, message: 'Must be at least 18 years old' },
                      max: { value: 80, message: 'Must be under 80 years old' }
                    })}
                  />
                  {errors.age && (
                    <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="form-label">
                  <Home className="h-4 w-4 inline mr-2" />
                  Address *
                </label>
                <textarea
                  className="form-textarea h-24"
                  placeholder="Enter your complete address"
                  {...register('address', { required: 'Address is required' })}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">
                  <Briefcase className="h-4 w-4 inline mr-2" />
                  Skills & Expertise *
                </label>
                <textarea
                  className="form-textarea h-24"
                  placeholder="Tell us about your skills, qualifications, and areas of expertise"
                  {...register('skills', { required: 'Skills information is required' })}
                />
                {errors.skills && (
                  <p className="text-red-500 text-sm mt-1">{errors.skills.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">
                  <Heart className="h-4 w-4 inline mr-2" />
                  Why do you want to volunteer? *
                </label>
                <textarea
                  className="form-textarea h-32"
                  placeholder="Share your motivation for volunteering with us"
                  {...register('motivation', { required: 'Motivation is required' })}
                />
                {errors.motivation && (
                  <p className="text-red-500 text-sm mt-1">{errors.motivation.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">
                  <Clock className="h-4 w-4 inline mr-2" />
                  Availability *
                </label>
                <select
                  className="form-input"
                  {...register('availability', { required: 'Availability is required' })}
                >
                  <option value="">Select your availability</option>
                  <option value="weekdays-morning">Weekdays - Morning (9 AM - 12 PM)</option>
                  <option value="weekdays-afternoon">Weekdays - Afternoon (12 PM - 5 PM)</option>
                  <option value="weekdays-evening">Weekdays - Evening (5 PM - 8 PM)</option>
                  <option value="weekends-morning">Weekends - Morning (9 AM - 12 PM)</option>
                  <option value="weekends-afternoon">Weekends - Afternoon (12 PM - 5 PM)</option>
                  <option value="weekends-evening">Weekends - Evening (5 PM - 8 PM)</option>
                  <option value="flexible">Flexible - Any time</option>
                </select>
                {errors.availability && (
                  <p className="text-red-500 text-sm mt-1">{errors.availability.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">
                  <MessageSquare className="h-4 w-4 inline mr-2" />
                  Previous Volunteer Experience
                </label>
                <textarea
                  className="form-textarea h-24"
                  placeholder="Tell us about any previous volunteer or social work experience (optional)"
                  {...register('experience')}
                />
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full text-lg py-4 group"
                >
                  {isSubmitting ? (
                    <div className="loading-spinner mx-auto"></div>
                  ) : (
                    <>
                      Submit Application
                      <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default VolunteerPage;