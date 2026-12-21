import heroConstructionImg from '../assets/images/hero_construction_seamless_1797820773270.jpg';
import aboutSiteInspectionImg from '../assets/images/about_site_inspection_1797817580119.jpg';
import projectActiveStructureImg from '../assets/images/project_active_structure_1797817581572.jpg';
import projectModernG1Img from '../assets/images/project_modern_g1_1797817581692.jpg';
import projectDuplexTurnkeyImg from '../assets/images/project_duplex_turnkey_1797817581980.jpg';
import projectCornerVillaImg from '../assets/images/project_corner_villa_1797817581007.jpg';
import type { ProjectLocalized } from '../data/translations';

export const SITE_IMAGES = {
  heroConstruction: heroConstructionImg,
  aboutInspection: aboutSiteInspectionImg,
  activeStructure: projectActiveStructureImg,
  modernG1: projectModernG1Img,
  duplexTurnkey: projectDuplexTurnkeyImg,
  cornerVilla: projectCornerVillaImg,
} as const;

export interface ProjectImageMeta {
  src: string;
  objectClass: string;
  altEn: string;
  altHi: string;
}

export const PROJECT_IMAGES: Record<ProjectLocalized['variant'], ProjectImageMeta> = {
  'modern-g1': {
    src: projectModernG1Img,
    objectClass: 'object-center',
    altEn: 'Completed modern G+1 independent family house with glass balcony and covered parking',
    altHi: 'काँच की बालकनी और कवर्ड पार्किंग के साथ तैयार आधुनिक जी+1 स्वतंत्र पारिवारिक मकान',
  },
  'duplex-turnkey': {
    src: projectDuplexTurnkeyImg,
    objectClass: 'object-center',
    altEn: 'Finished turnkey duplex residence at dusk with warm exterior lighting and wooden louvers',
    altHi: 'वार्म एक्सटीरियर लाइटिंग और वुडन लूवर्स के साथ तैयार टर्नकी डुप्लेक्स मकान',
  },
  'corner-villa': {
    src: projectCornerVillaImg,
    objectClass: 'object-center',
    altEn: 'Two-storey corner plot independent house featuring dual balconies and clean contemporary facade',
    altHi: 'दोहरी बालकनी और आधुनिक फ्रंट एलिवेशन के साथ दो मंजिला कॉर्नर प्लॉट मकान',
  },
  'facade-remodel': {
    src: aboutSiteInspectionImg,
    objectClass: 'object-top',
    altEn: 'Civil engineer and site supervisor reviewing structural drawings during brick and RCC renovation',
    altHi: 'ईंट और आरसीसी निर्माण व रिनोवेशन के दौरान नक्शे की जांच करते सिविल इंजीनियर और साइट सुपरवाइज़र',
  },
  'compact-family': {
    src: projectActiveStructureImg,
    objectClass: 'object-center',
    altEn: 'Active RCC roof slab reinforcement steel grid, shuttering, and brickwork on a compact plot',
    altHi: 'कॉम्पैक्ट प्लॉट पर सक्रिय आरसीसी छत स्लैब सरिया बांधने, शटरिंग और चिनाई का कार्य',
  },
  'floor-extension': {
    src: heroConstructionImg,
    objectClass: 'object-center',
    altEn: 'Upper-floor brick and RCC extension under active construction at golden hour',
    altHi: 'सुनहरी धूप में सक्रिय निर्माण के तहत ऊपर की मंजिल का ईंट और आरसीसी विस्तार',
  },
};
