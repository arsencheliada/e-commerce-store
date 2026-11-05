import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ReturnsExchangesModal from './ReturnsExchangesModal';
import FAQModal from './FAQModal';
import PrivacyPolicyModal from './PrivacyPolicyModal';
import TermsOfServiceModal from './TermsOfServiceModal';
import CookiePolicyModal from './CookiePolicyModal';

const Footer = () => {
  const [showReturnsModal, setShowReturnsModal] = useState(false);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
