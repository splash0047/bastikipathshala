import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Heart, BookOpen, Award, Smile, Zap, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const HomePage = () => {
  const [stats, setStats] = useState({
    volunteers: 0,
    donations: 0,
    total_donations: 0,
    contacts: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Quality Education',
      description: 'Providing comprehensive education programs tailored for girls from underserved communities.',
      color: 'text-blue-500'
    },
    {
      icon: Zap,
      title: 'Skill Development',
      description: 'Teaching practical skills and digital literacy to prepare girls for future opportunities.',
      color: 'text-purple-500'
    },
    {
      icon: Heart,
      title: 'Health & Nutrition',
      description: 'Ensuring proper health care and nutritional support for holistic development.',
      color: 'text-red-500'
    },
    {
      icon: Award,
      title: 'Leadership Training',
      description: 'Building confidence and leadership qualities to create future changemakers.',
      color: 'text-green-500'
    }
  ];

  const impacts = [
    { number: '500+', label: 'Girls Educated', icon: BookOpen },
    { number: '50+', label: 'Volunteers', icon: Users },
    { number: '25+', label: 'Programs', icon: Target },
    { number: '₹10L+', label: 'Funds Raised', icon: Heart }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Parent',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332-52e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
      content: 'Basti Ke Pathshala has transformed my daughter\'s life. She\'s now confident, educated, and has big dreams for her future.'
    },
    {
      name: 'Rekha Devi',
      role: 'Community Leader',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
      content: 'This organization has brought hope to our community. The way they work with girls is truly inspiring and impactful.'
    },
    {
      name: 'Anita Kumari',
      role: 'Former Student',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
      content: 'Thanks to Basti Ke Pathshala, I completed my education and now work as a teacher, inspiring other girls like me.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522661067900-ab829854a57f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxnaXJscyUyMGVkdWNhdGlvbnxlbnwwfHx8fDE3NTQxOTgzMTl8MA&ixlib=rb-4.1.0&q=85"
            alt="Girls Education"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-secondary-900/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Empowering Girls Through
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                Education & Hope
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join us in creating a brighter future for girls in underserved communities. 
              Together, we can break barriers and build dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/donate" className="btn-primary text-lg px-8 py-4 group">
                Support Our Mission
                <Heart className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Link>
              <Link to="/volunteer" className="btn-secondary text-lg px-8 py-4 group">
                Become a Volunteer
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <ChevronRight className="h-6 w-6 text-white rotate-90" />
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 flex justify-center">
                  <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <impact.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="font-display text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  {impact.number}
                </div>
                <p className="text-gray-600 font-medium">{impact.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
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
                Building Dreams in Every
                <span className="gradient-text"> Basti</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Basti Ke Pathshala is more than an NGO - we're a movement dedicated to transforming 
                the lives of girls in underserved communities. Through education, skill development, 
                and community support, we're breaking the cycle of poverty and creating pathways to success.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Our holistic approach focuses on not just academic learning, but also life skills, 
                health awareness, and leadership development. We believe every girl deserves the 
                opportunity to dream big and achieve her goals.
              </p>
              <Link to="/about" className="btn-primary group">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1615466178532-b6d2f9c304de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxnaXJscyUyMGVkdWNhdGlvbnxlbnwwfHx8fDE3NTQxOTgzMTl8MA&ixlib=rb-4.1.0&q=85"
                alt="Girls in education"
                className="rounded-2xl shadow-2xl w-full object-cover h-96"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Smile className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-bold text-gray-900">99% Success Rate</p>
                    <p className="text-sm text-gray-600">Girls completing our programs</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features/Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Programs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive programs designed to empower girls and create lasting change in communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group card-shadow bg-white p-6 rounded-xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4">
                  <div className={`inline-block p-3 rounded-lg bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300`}>
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Stories of <span className="gradient-text">Transformation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from the community members whose lives have been touched by our work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl card-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Join our mission to empower girls and transform communities. Every contribution, 
              big or small, creates lasting change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/donate" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                Donate Today
                <Heart className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform inline" />
              </Link>
              <Link to="/volunteer" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                Join as Volunteer
                <Users className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform inline" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;