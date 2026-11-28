// Sample data for the three susu groups. Each member has a name and a paid value.
// ids are used as React keys.
const groups = [
  {
    id: 1,
    name: 'Family Circle',
    amount: 100,
    frequency: 'weekly',
    members: [
      { id: 1, name: 'Ama Mensah', paid: true },
      { id: 2, name: 'Kofi Boateng', paid: true },
      { id: 3, name: 'Akosua Owusu', paid: false },
      { id: 4, name: 'Yaw Asante', paid: true },
      { id: 5, name: 'Efua Quaye', paid: false },
    ],
  },
  {
    id: 2,
    name: 'Office Colleagues',
    amount: 500,
    frequency: 'monthly',
    members: [
      { id: 1, name: 'Kwame Darko', paid: true },
      { id: 2, name: 'Abena Sarpong', paid: true },
      { id: 3, name: 'Kojo Appiah', paid: true },
      { id: 4, name: 'Adwoa Tetteh', paid: false },
    ],
  },
  {
    id: 3,
    name: 'Classmates Susu',
    amount: 50,
    frequency: 'weekly',
    members: [
      { id: 1, name: 'Esi Ankrah', paid: false },
      { id: 2, name: 'Nana Yeboah', paid: false },
      { id: 3, name: 'Fiifi Addo', paid: true },
      { id: 4, name: 'Maame Serwaa', paid: false },
      { id: 5, name: 'Kweku Opoku', paid: true },
      { id: 6, name: 'Selina Nartey', paid: false },
    ],
  },
]

export default groups
