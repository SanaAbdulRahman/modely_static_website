
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

interface IFormInput {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  phone: yup.string().matches(/^[0-9-()+ ]*$/, 'Invalid phone number format'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters long'),
});

const EnquiryPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<IFormInput>({
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    console.log(data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        className="text-center max-w-md mx-auto py-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle className="mx-auto h-20 w-20 text-green-500 mb-4" />
        <h2 className="text-3xl font-bold text-brand-text mb-2">Thank You!</h2>
        <p className="text-brand-text-secondary">Your enquiry has been sent successfully. We will get back to you shortly.</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.h1 
        className="text-4xl md:text-5xl font-bold text-brand-text text-center mb-12"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Get in Touch
      </motion.h1>
      <motion.form 
        onSubmit={handleSubmit(onSubmit)} 
        className="space-y-6 bg-brand-secondary p-8 rounded-lg shadow-lg shadow-black/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-text-secondary">Name</label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className="mt-1 block w-full bg-brand-primary border-gray-600 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent text-brand-text p-2"
          />
          {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-text-secondary">Email</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="mt-1 block w-full bg-brand-primary border-gray-600 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent text-brand-text p-2"
          />
          {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-brand-text-secondary">Phone (Optional)</label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className="mt-1 block w-full bg-brand-primary border-gray-600 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent text-brand-text p-2"
          />
          {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-brand-text-secondary">Message</label>
          <textarea
            id="message"
            rows={4}
            {...register('message')}
            className="mt-1 block w-full bg-brand-primary border-gray-600 rounded-md shadow-sm focus:ring-brand-accent focus:border-brand-accent text-brand-text p-2"
          ></textarea>
          {errors.message && <p className="mt-2 text-sm text-red-500">{errors.message.message}</p>}
        </div>
        <div>
          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent focus:ring-offset-brand-secondary transition-colors"
          >
            Send Message <Send size={16} />
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default EnquiryPage;
