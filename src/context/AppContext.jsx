import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const SEED_DONATIONS = [
  { id: 1, donor: 'Ahmad Raza', amount: 50000, purpose: 'Education Fund', date: '2026-04-01', status: 'Received', method: 'Bank Transfer' },
  { id: 2, donor: 'Fatima Khan', amount: 25000, purpose: 'Medical Aid', date: '2026-04-05', status: 'Received', method: 'Cash' },
  { id: 3, donor: 'Omar Siddiqui', amount: 100000, purpose: 'Orphan Welfare', date: '2026-04-10', status: 'Pending', method: 'Cheque' },
  { id: 4, donor: 'Sara Ali', amount: 15000, purpose: 'Food Drive', date: '2026-03-28', status: 'Received', method: 'Online' },
  { id: 5, donor: 'Zaid Hamid', amount: 75000, purpose: 'Education Fund', date: '2026-03-20', status: 'Received', method: 'Bank Transfer' },
];

const SEED_BENEFICIARIES = [
  { id: 1, name: 'Muhammad Bilal', category: 'Orphan', support: 'Monthly Stipend', contact: '0300-1234567', location: 'Rawalpindi', status: 'Active' },
  { id: 2, name: 'Aisha Noor', category: 'Widow', support: 'Medical Aid', contact: '0321-9876543', location: 'Islamabad', status: 'Active' },
  { id: 3, name: 'Hassan Tariq', category: 'Student', support: 'Education Scholarship', contact: '0345-5556677', location: 'Lahore', status: 'Active' },
  { id: 4, name: 'Sana Malik', category: 'Disabled', support: 'Monthly Stipend', contact: '0333-1112233', location: 'Rawalpindi', status: 'Inactive' },
];

const SEED_EVENTS = [
  { id: 1, title: 'Ramadan Food Drive 2026', date: '2026-05-15', location: 'Liaquat Bagh, Rawalpindi', description: 'Annual food distribution for deserving families during Ramadan.', type: 'Fundraiser', status: 'Upcoming' },
  { id: 2, title: 'Education Scholarship Ceremony', date: '2026-06-01', location: 'Pearl Continental, Islamabad', description: 'Annual ceremony to award scholarships to deserving students.', type: 'Ceremony', status: 'Upcoming' },
  { id: 3, title: 'Medical Camp', date: '2026-04-20', location: 'Satellite Town, Rawalpindi', description: 'Free medical consultation and medicines for underprivileged.', type: 'Camp', status: 'Completed' },
];

const SEED_VOLUNTEERS = [
  { id: 1, name: 'Ali Hassan', role: 'Coordinator', email: 'ali@example.com', phone: '0300-1111111', department: 'Operations', status: 'Active', joined: '2025-01-15' },
  { id: 2, name: 'Maria Shah', role: 'Social Worker', email: 'maria@example.com', phone: '0321-2222222', department: 'Welfare', status: 'Active', joined: '2025-03-20' },
  { id: 3, name: 'Usman Butt', role: 'Accountant', email: 'usman@example.com', phone: '0333-3333333', department: 'Finance', status: 'Active', joined: '2024-11-10' },
];

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch { return fallback; }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('ts_theme') || 'dark');
  const [donations, setDonations] = useState(() => loadFromStorage('ts_donations', SEED_DONATIONS));
  const [beneficiaries, setBeneficiaries] = useState(() => loadFromStorage('ts_beneficiaries', SEED_BENEFICIARIES));
  const [events, setEvents] = useState(() => loadFromStorage('ts_events', SEED_EVENTS));
  const [volunteers, setVolunteers] = useState(() => loadFromStorage('ts_volunteers', SEED_VOLUNTEERS));
  const [orgName, setOrgName] = useState(() => localStorage.getItem('ts_orgname') || 'TrustSphere Foundation');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ts_theme', theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem('ts_donations', JSON.stringify(donations)); }, [donations]);
  useEffect(() => { localStorage.setItem('ts_beneficiaries', JSON.stringify(beneficiaries)); }, [beneficiaries]);
  useEffect(() => { localStorage.setItem('ts_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('ts_volunteers', JSON.stringify(volunteers)); }, [volunteers]);
  useEffect(() => { localStorage.setItem('ts_orgname', orgName); }, [orgName]);

  const nextId = (arr) => arr.length ? Math.max(...arr.map(i => i.id)) + 1 : 1;

  // Donations CRUD
  const addDonation = (d) => setDonations(prev => [...prev, { ...d, id: nextId(prev) }]);
  const updateDonation = (id, d) => setDonations(prev => prev.map(x => x.id === id ? { ...x, ...d } : x));
  const deleteDonation = (id) => setDonations(prev => prev.filter(x => x.id !== id));

  // Beneficiaries CRUD
  const addBeneficiary = (b) => setBeneficiaries(prev => [...prev, { ...b, id: nextId(prev) }]);
  const updateBeneficiary = (id, b) => setBeneficiaries(prev => prev.map(x => x.id === id ? { ...x, ...b } : x));
  const deleteBeneficiary = (id) => setBeneficiaries(prev => prev.filter(x => x.id !== id));

  // Events CRUD
  const addEvent = (e) => setEvents(prev => [...prev, { ...e, id: nextId(prev) }]);
  const updateEvent = (id, e) => setEvents(prev => prev.map(x => x.id === id ? { ...x, ...e } : x));
  const deleteEvent = (id) => setEvents(prev => prev.filter(x => x.id !== id));

  // Volunteers CRUD
  const addVolunteer = (v) => setVolunteers(prev => [...prev, { ...v, id: nextId(prev) }]);
  const updateVolunteer = (id, v) => setVolunteers(prev => prev.map(x => x.id === id ? { ...x, ...v } : x));
  const deleteVolunteer = (id) => setVolunteers(prev => prev.filter(x => x.id !== id));

  const clearAllData = () => {
    setDonations(SEED_DONATIONS);
    setBeneficiaries(SEED_BENEFICIARIES);
    setEvents(SEED_EVENTS);
    setVolunteers(SEED_VOLUNTEERS);
  };

  const totalDonations = donations.reduce((s, d) => s + Number(d.amount), 0);

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      donations, addDonation, updateDonation, deleteDonation,
      beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiary,
      events, addEvent, updateEvent, deleteEvent,
      volunteers, addVolunteer, updateVolunteer, deleteVolunteer,
      totalDonations, orgName, setOrgName, clearAllData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
