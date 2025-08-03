import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { Heart, CreditCard, User, Mail, Phone, MessageSquare, Send, CheckCircle, Gift, Target, Users, BookOpen } from 'lucide-react';

const DonatePage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm();

  const watchAmount = watch('amount');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const donationData = {
        ...data,
        donation_type: donationType,
        amount: parseFloat(data.amount)
      };
      
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/donations`, donationData);
      toast.success('Thank you for your generous donation! Your contribution will make a real difference.');
      setIsSubmitted(true);
      reset();
    } catch (error) {
      toast.error('Failed to process donation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const predefinedAmounts = [500, 1000, 2500, 5000, 10000];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setValue('amount', amount);
  };

  const impactInfo = [
    {
      amount: 500,
      impact: 'Provides school supplies for 2 girls for a month',
      icon: BookOpen,
      color: 'text-blue-500'
    },
    {
      amount: 1000,
      impact: 'Covers nutritious meals for 5 girls for a week',
      icon: Heart,
      color: 'text-red-500'
    },
    {
      amount: 2500,
      impact: 'Sponsors skill development workshop for 10 girls',
      icon: Target,
      color: 'text-green-500'
    },
    {
      amount: 5000,
      impact: 'Funds complete education support for 1 girl for 3 months',
      icon: Users,
      color: 'text-purple-500'
    }
  ];

  const donationReasons = [
    {
      title: 'Education Support',
      description: 'Help provide quality education, books, and learning materials to girls in need.',
      percentage: 40
    },
    {
      title: 'Health & Nutrition',
      description: 'Ensure proper healthcare, nutritious meals, and wellness programs.',
      percentage: 30
    },
    {
      title: 'Skill Development',
      description: 'Fund vocational training, digital literacy, and life skills programs.',
      percentage: 20
    },
    {
      title: 'Infrastructure',
      description: 'Build and maintain learning centers, libraries, and safe spaces.',
      percentage: 10
    }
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
            Thank You for Your Donation!
          </h2>
          <p className="text-gray-600 mb-6">
            Your generous contribution will directly impact the lives of girls in our community. 
            You'll receive a confirmation email shortly.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="btn-primary w-full"
          >
            Make Another Donation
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
            src="https://images.unsplash.com/photo-1527525443983-6e60c75fff46?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxjb21tdW5pdHl8ZW58MHx8fHwxNzU0MTk4MzI4fDA&ixlib=rb-4.1.0&q=85"
            alt="Community"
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
              Support Our <span className="text-yellow-300">Mission</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Your donation can transform lives and create opportunities for girls who dream of a brighter future. 
              Every rupee counts in building a better tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your <span className="gradient-text">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how your donation makes a real difference in the lives of girls
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl card-shadow text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 flex justify-center">
                  <div className="bg-gray-50 group-hover:bg-gray-100 p-4 rounded-full transition-colors duration-300">
                    <info.icon className={`h-8 w-8 ${info.color}`} />
                  </div>
                </div>
                <div className="font-display text-2xl font-bold gradient-text mb-2">
                  ₹{info.amount.toLocaleString()}
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {info.impact}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Donations Are Used */}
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
                How We Use Your <span className="gradient-text">Donations</span>
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We believe in transparency. Here's exactly how your donation is utilized 
                to create maximum impact for the girls we serve.
              </p>
              
              <div className="space-y-6">
                {donationReasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900">{reason.title}</h3>
                      <span className="text-primary-600 font-bold">{reason.percentage}%</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{reason.description}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${reason.percentage}%` }}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/325521/pexels-photo-325521.jpeg"
                alt="Community gathering"
                className="rounded-2xl shadow-2xl w-full object-cover h-96"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Gift className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-bold text-gray-900">100% Transparent</p>
                    <p className="text-sm text-gray-600">Every rupee tracked</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Make a <span className="gradient-text">Donation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your donation amount and help us continue our mission of empowering girls.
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
              {/* Donation Type */}
              <div>
                <label className="form-label">Donation Type</label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setDonationType('one-time')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-colors duration-200 ${
                      donationType === 'one-time'
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 mx-auto mb-2" />
                    <div className="font-medium">One-time</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationType('monthly')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-colors duration-200 ${
                      donationType === 'monthly'
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Heart className="h-5 w-5 mx-auto mb-2" />
                    <div className="font-medium">Monthly</div>
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="form-label">Select Amount (₹)</label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleAmountSelect(amount)}
                      className={`p-3 rounded-lg border-2 transition-colors duration-200 font-medium ${
                        selectedAmount === amount || watchAmount == amount
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      ₹{amount.toLocaleString()}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  className="form-input"
                  placeholder="Enter custom amount"
                  min="100"
                  {...register('amount', {
                    required: 'Amount is required',
                    min: { value: 100, message: 'Minimum donation is ₹100' }
                  })}
                />
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                )}
              </div>

              {/* Donor Information */}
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
                    {...register('donor_name', { required: 'Name is required' })}
                  />
                  {errors.donor_name && (
                    <p className="text-red-500 text-sm mt-1">{errors.donor_name.message}</p>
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

              <div>
                <label className="form-label">
                  <Phone className="h-4 w-4 inline mr-2" />
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Enter your phone number"
                  {...register('phone')}
                />
              </div>

              <div>
                <label className="form-label">
                  <MessageSquare className="h-4 w-4 inline mr-2" />
                  Message (Optional)
                </label>
                <textarea
                  className="form-textarea h-24"
                  placeholder="Leave a message or dedication for your donation"
                  {...register('message')}
                />
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Note:</strong> This is a donation form for demonstration purposes. 
                  In a real implementation, this would integrate with a payment gateway like 
                  Stripe, Razorpay, or PayPal for secure payment processing.
                </p>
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
                      {watchAmount ? `Donate ₹${parseFloat(watchAmount || 0).toLocaleString()}` : 'Donate Now'}
                      <Heart className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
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

export default DonatePage;