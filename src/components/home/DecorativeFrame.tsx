import React from 'react';
import { PremiumBackdrop } from '../common/PremiumScreenBackground';

/**
 * DecorativeFrame now serves as the background layer
 * with the stone texture and ambient glow as per the new design.
 */
const DecorativeFrame: React.FC = () => {
  return <PremiumBackdrop variant="home" showFloatingElements={true} />;
};

export default DecorativeFrame;
