import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Heart, Award, BookOpen, Globe, Zap, Lightbulb } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every girl with empathy and understanding, recognizing her unique challenges and potential.',
      color: 'text-red-500'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in our educational programs and community initiatives.',
      color: 'text-yellow-500'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of community support and work together to create lasting change.',
      color: 'text-blue-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously evolve our methods to meet the changing needs of the girls we serve.',
      color: 'text-purple-500'
    }
  ];

  const teamMembers = [
    {
      name: 'Dr. Sunita Sharma',
      role: 'Founder & Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
      bio: 'A passionate educator with 20+ years of experience in community development and girl child empowerment.'
    },
    {
      name: 'Ravi Kumar',
      role: 'Program Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
      bio: 'Specialist in educational program design with a focus on skill development and digital literacy.'
    },
    {
      name: 'Priya Patel',
      role: 'Community Outreach Lead',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
      bio: 'Expert in community engagement and building sustainable partnerships with local stakeholders.'
    },
    {
      name: 'Amit Singh',
      role: 'Health & Nutrition Coordinator',
      image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
      bio: 'Healthcare professional dedicated to ensuring holistic development through proper health and nutrition programs.'
    }
  ];

  const milestones = [
    { year: '2018', title: 'Founded', description: 'Basti Ke Pathshala was founded with a mission to empower girls through education' },
    { year: '2019', title: 'First Center', description: 'Opened our first learning center serving 50 girls in New Delhi' },
    { year: '2020', title: 'Digital Expansion', description: 'Launched digital literacy programs during the pandemic' },
    { year: '2021', title: '200+ Girls', description: 'Reached milestone of serving 200+ girls across multiple centers' },
    { year: '2022', title: 'Skill Programs', description: 'Introduced vocational training and skill development programs' },
    { year: '2023', title: 'Community Impact', description: 'Expanded to serve 500+ girls with community-wide initiatives' },
    { year: '2024', title: 'Recognition', description: 'Received state recognition for outstanding contribution to girl child education' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-secondary-600 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1636986905406-758b0e280f49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxlbXBvd2VybWVudHxlbnwwfHx8fDE3NTQxOTgzMjR8MA&ixlib=rb-4.1.0&q=85"
            alt="Empowerment"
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
              About <span className="text-yellow-300">Basti Ke Pathshala</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Transforming lives, one girl at a time. Learn about our journey, mission, 
              and the incredible impact we're making in communities across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Target className="h-8 w-8 text-primary-600 mr-3" />
                  <h2 className="font-display text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To empower girls from underserved communities through quality education, 
                  skill development, and community support, enabling them to break the cycle 
                  of poverty and become leaders of tomorrow. We believe that educating a girl 
                  transforms not just her life, but her entire family and community.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-6">
                  <Globe className="h-8 w-8 text-secondary-600 mr-3" />
                  <h2 className="font-display text-3xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  A world where every girl, regardless of her background, has access to 
                  quality education and equal opportunities to realize her full potential. 
                  We envision thriving communities where girls are valued, educated, 
                  and empowered to drive positive change.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1636987050384-9b079c700f63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxlbXBvd2VybWVudHxlbnwwfHx8fDE3NTQxOTgzMjR8MA&ixlib=rb-4.1.0&q=85"
                alt="Unity and empowerment"
                className="rounded-2xl shadow-2xl w-full object-cover h-96"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our work and define our commitment to the communities we serve
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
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
                    <value.icon className={`h-8 w-8 ${value.color}`} />
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey/Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to transforming hundreds of lives - see how we've grown
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} ml-12 md:ml-0`}>
                    <div className="bg-white p-6 rounded-xl card-shadow">
                      <div className="font-display text-2xl font-bold gradient-text mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="font-semibold text-xl text-gray-900 mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full border-4 border-white shadow-lg"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to making a difference in the lives of girls
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl card-shadow text-center group overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that tell the story of lives transformed and communities empowered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <div className="font-display text-4xl font-bold gradient-text mb-2">500+</div>
              <p className="text-gray-600 font-medium">Girls Educated</p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-10 w-10 text-white" />
              </div>
              <div className="font-display text-4xl font-bold gradient-text mb-2">50+</div>
              <p className="text-gray-600 font-medium">Active Volunteers</p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <div className="font-display text-4xl font-bold gradient-text mb-2">25+</div>
              <p className="text-gray-600 font-medium">Programs Running</p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <div className="font-display text-4xl font-bold gradient-text mb-2">₹10L+</div>
              <p className="text-gray-600 font-medium">Funds Raised</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;