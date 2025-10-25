import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Club {
  id: string;
  name: string;
  description: string;
  logo: string;
  contacts: { name: string; phone: string; email?: string }[];
}

export interface Event {
  id: string;
  clubId: string;
  title: string;
  date: string;
  location: string;
  timings: string;
  description: string;
  posterUrl: string;
  registrationUrl: string;
  certificatesUrl?: string;
}

export interface Recruitment {
  id: string;
  clubId: string;
  position: string;
  description: string;
  deadline: string;
  isActive: boolean;
}

export interface Application {
  id: string;
  recruitmentId: string;
  clubId: string;
  name: string;
  rollNumber: string;
  section: string;
  year: string;
  branch: string;
  submittedAt?: string;
}

interface AppContextType {
  clubs: Club[];
  events: Event[];
  recruitments: Recruitment[];
  applications: Application[];
  addClub: (club: Omit<Club, 'id'>) => void;
  addEvent: (event: Omit<Event, 'id'>) => void;
  addRecruitment: (recruitment: Omit<Recruitment, 'id'>) => void;
  addApplication: (application: Omit<Application, 'id'>) => void;
  updateEvent: (id: string, certificatesUrl: string) => void;
  isAdmin: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CLUBS: 'cbit_clubs',
  EVENTS: 'cbit_events',
  RECRUITMENTS: 'cbit_recruitments',
  APPLICATIONS: 'cbit_applications',
  IS_ADMIN: 'cbit_is_admin',
};

// Initial club data
const initialClubs: Club[] = [
  {
    id: '1',
    name: 'Tech Club',
    description: 'Explore the latest in technology, coding competitions, and hackathons.',
    logo: '💻',
    contacts: [{ name: 'Admin', phone: '+91 1234567890', email: 'tech@cbit.ac.in' }],
  },
  {
    id: '2',
    name: 'Literary Club',
    description: 'Celebrate literature through debates, poetry, and creative writing.',
    logo: '📚',
    contacts: [{ name: 'Admin', phone: '+91 1234567891', email: 'literary@cbit.ac.in' }],
  },
  {
    id: '3',
    name: 'Music Club',
    description: 'Express yourself through music, performances, and jam sessions.',
    logo: '🎵',
    contacts: [{ name: 'Admin', phone: '+91 1234567892', email: 'music@cbit.ac.in' }],
  },
  {
    id: '4',
    name: 'Photography Club',
    description: 'Capture moments and learn the art of photography.',
    logo: '📷',
    contacts: [{ name: 'Admin', phone: '+91 1234567893', email: 'photo@cbit.ac.in' }],
  },
  {
    id: '5',
    name: 'Dance Club',
    description: 'Move to the rhythm with various dance forms and performances.',
    logo: '💃',
    contacts: [{ name: 'Admin', phone: '+91 1234567894', email: 'dance@cbit.ac.in' }],
  },
  {
    id: '6',
    name: 'Innovation Club',
    description: 'Foster innovation and entrepreneurship among students.',
    logo: '💡',
    contacts: [{ name: 'Admin', phone: '+91 1234567895', email: 'innovation@cbit.ac.in' }],
  },
  {
    id: '7',
    name: 'Social Service Club',
    description: 'Make a difference through community service and social initiatives.',
    logo: '🤝',
    contacts: [{ name: 'Admin', phone: '+91 1234567896', email: 'social@cbit.ac.in' }],
  },
  {
    id: '8',
    name: 'Debate & Quiz CLub',
    description: 'Sharpen your mind with debates, quizzes, and intellectual discussions.',
    logo: '🎯',
    contacts: [{ name: 'Admin', phone: '+91 1234567897', email: 'debate@cbit.ac.in' }],
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clubs, setClubs] = useState<Club[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.CLUBS);
    return stored ? JSON.parse(stored) : initialClubs;
  });

  const [events, setEvents] = useState<Event[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return stored ? JSON.parse(stored) : [];
  });

  const [recruitments, setRecruitments] = useState<Recruitment[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.RECRUITMENTS);
    return stored ? JSON.parse(stored) : [];
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    return stored ? JSON.parse(stored) : [];
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.IS_ADMIN) === 'true';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CLUBS, JSON.stringify(clubs));
  }, [clubs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECRUITMENTS, JSON.stringify(recruitments));
  }, [recruitments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.IS_ADMIN, isAdmin.toString());
  }, [isAdmin]);

  const addClub = (club: Omit<Club, 'id'>) => {
    const newClub = { ...club, id: Date.now().toString() };
    setClubs((prev) => [...prev, newClub]);
  };

  const addEvent = (event: Omit<Event, 'id'>) => {
    const newEvent = { ...event, id: Date.now().toString() };
    setEvents((prev) => [...prev, newEvent]);
  };

  const addRecruitment = (recruitment: Omit<Recruitment, 'id'>) => {
    const newRecruitment = { ...recruitment, id: Date.now().toString() };
    setRecruitments((prev) => [...prev, newRecruitment]);
  };

  const addApplication = (application: Omit<Application, 'id'>) => {
    const newApplication = {
      ...application,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    };
    setApplications((prev) => [...prev, newApplication]);
  };

  const updateEvent = (id: string, certificatesUrl: string) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, certificatesUrl } : event))
    );
  };

  const login = (username: string, password: string): boolean => {
    // Simple authentication - in production, use proper authentication
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
  };

  return (
    <AppContext.Provider
      value={{
        clubs,
        events,
        recruitments,
        applications,
        addClub,
        addEvent,
        addRecruitment,
        addApplication,
        updateEvent,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
