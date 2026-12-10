import React from 'react';
import { motion } from 'framer-motion';

/**
 * Anime l'apparition de son contenu lorsqu'il entre dans le viewport
 * (effet « rideau » discret, cohérent sur toutes les pages publiques).
 */
const DIRECTIONS = {
  up: { y: 28, x: 0 },
  down: { y: -28, x: 0 },
  left: { y: 0, x: 28 },
  right: { y: 0, x: -28 },
  none: { y: 0, x: 0 },
};

const Reveal = ({ children, direction = 'up', delay = 0, duration = 0.6, className = '', once = true, as: Component = motion.div }) => {
  const offset = DIRECTIONS[direction] || DIRECTIONS.up;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
