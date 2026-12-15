
import React from 'react';
import { HistoricalEra } from './types';

export const ERAS: HistoricalEra[] = [
  {
    id: 'victorian',
    name: 'Victorian London',
    description: 'The distinguished era of steam, gaslight, and refined elegance.',
    promptSuffix: 'as a dignified Victorian aristocrat in 1880s London, wearing period-accurate velvet and silk attire, standing in a misty cobblestone street with gas lamps.',
    thumbnail: 'https://picsum.photos/seed/victorian/400/300'
  },
  {
    id: 'samurai',
    name: 'Edo Period Japan',
    description: 'The glorious golden age of the Samurai and traditional arts.',
    promptSuffix: 'as a legendary Samurai warrior in Edo-period Japan, wearing intricate traditional armor and a silk kimono, standing under cherry blossoms near a wooden temple.',
    thumbnail: 'https://picsum.photos/seed/samurai/400/300'
  },
  {
    id: 'renaissance',
    name: 'Renaissance Florence',
    description: 'A magnificent rebirth of art, culture, and humanism.',
    promptSuffix: 'as a figure in a Renaissance oil painting by Da Vinci, wearing a heavy brocade gown and ornate jewelry, in a Florentine palazzo overlooking the Arno river.',
    thumbnail: 'https://picsum.photos/seed/renaissance/400/300'
  },
  {
    id: 'egypt',
    name: 'Ancient Egypt',
    description: 'The mystical land of Pharaohs and magnificent Nile wonders.',
    promptSuffix: 'as a powerful Pharaoh in Ancient Egypt, wearing a gold Nemes headpiece and lapis lazuli collar, standing before the Great Sphinx at sunset.',
    thumbnail: 'https://picsum.photos/seed/egypt/400/300'
  },
  {
    id: 'roaring20s',
    name: 'Roaring Twenties',
    description: 'The spectacular era of Jazz, glamour, and the Art Deco revolution.',
    promptSuffix: 'as a stylish socialite in the 1920s Jazz Age, wearing a beaded flapper dress and headband, in a smoky Art Deco ballroom with a golden jazz band.',
    thumbnail: 'https://picsum.photos/seed/20s/400/300'
  },
  {
    id: 'cyberpunk',
    name: 'Cybernetic Future',
    description: 'An extraordinary neon-illuminated vision of the 22nd century.',
    promptSuffix: 'as a high-tech operative in a cyberpunk neo-Tokyo, wearing glowing LED-lined techwear, surrounded by neon signs and flying vehicles in the rain.',
    thumbnail: 'https://picsum.photos/seed/cyber/400/300'
  }
];

export const COLORS = {
  GOLD: '#D4AF37',
  NAVY: '#002366',
  CHAMPAGNE: '#F7E7CE',
  MARBLE: '#F5F5F5',
};
