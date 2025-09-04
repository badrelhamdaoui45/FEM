
export type Volunteer = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  hint: string;
};

export const volunteers: Volunteer[] = [
  { 
    id: 'FEM001', 
    name: 'Alice Dubois', 
    role: 'Fondatrice & Présidente', 
    avatar: 'https://picsum.photos/100/100?random=1',
    hint: 'woman portrait'
  },
  { 
    id: 'FEM002', 
    name: 'Béatrice Martin', 
    role: 'Coordinatrice des Événements', 
    avatar: 'https://picsum.photos/100/100?random=2',
    hint: 'person smiling'
  },
  { 
    id: 'FEM003', 
    name: 'Chloé Bernard', 
    role: 'Responsable des Partenariats', 
    avatar: 'https://picsum.photos/100/100?random=3',
    hint: 'professional woman'
  },
  { 
    id: 'FEM004', 
    name: 'David Petit', 
    role: 'Bénévole Logistique', 
    avatar: 'https://picsum.photos/100/100?random=4',
    hint: 'man smiling'
  },
  { 
    id: 'FM546', 
    name: 'Nathalie Robiquet', 
    role: 'Bénévole Accueil', 
    avatar: 'https://picsum.photos/100/100?random=5',
    hint: 'woman professional'
  },
];
