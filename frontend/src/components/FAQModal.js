import React, { useState } from 'react';

const FAQModal = ({ isOpen, onClose }) => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqs = [
    {
      question: "How do I place an order?",
      answer: "Simply browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or sign in to complete your purchase."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our encrypted payment gateway."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days within the country, and 7-14 business days for international orders. Express shipping options are available for faster delivery."
    },
    {
      question: "Can I track my order?",
      answer: "Yes! Once your order ships, you'll receive a tracking number via email. You can also track your order status in your account dashboard."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items. Items must be in original condition with tags attached. Please see our Returns & Exchanges section for full details."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by destination. Check out at checkout for specific rates to your location."
    },
    {
      question: "How do I update my account information?",
      answer: "Log into your account and go to 'Account Settings' to update your personal information, shipping addresses, and payment methods."
    },
    {
      question: "What if I receive a damaged item?",
      answer: "If you receive a damaged item, please contact us immediately with photos of the damage. We'll arrange for a replacement or full refund at no cost to you."
    },
    {
      question: "Do you have a mobile app?",
      answer: "Currently, we don't have a mobile app, but our website is fully responsive and optimized for mobile devices. You can bookmark our site for easy access."
    }
  ];

