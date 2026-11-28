import { useState } from 'react'
import initialGroups from './data/groups'
import Header from './components/Header'
import GroupList from './components/GroupList'

function App() {
  const [groups, setGroups] = useState(initialGroups)

  // Every update builds new arrays and objects (map, filter, spread). Nothing is changed in place.
  function updateGroup(groupId, update) {
    setGroups((current) => current.map((group) => (group.id === groupId ? update(group) : group)))
  }

  function togglePaid(groupId, memberId) {
    updateGroup(groupId, (group) => ({
      ...group,
      members: group.members.map((member) =>
        member.id === memberId ? { ...member, paid: !member.paid } : member,
      ),
    }))
  }

  function addMember(groupId, name) {
    updateGroup(groupId, (group) => {
      const nextId = Math.max(0, ...group.members.map((member) => member.id)) + 1
      return { ...group, members: [...group.members, { id: nextId, name, paid: false }] }
    })
  }

  function removeMember(groupId, memberId) {
    updateGroup(groupId, (group) => ({
      ...group,
      members: group.members.filter((member) => member.id !== memberId),
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-10">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">Your groups</h2>
        <GroupList
          groups={groups}
          onTogglePaid={togglePaid}
          onAddMember={addMember}
          onRemoveMember={removeMember}
        />
      </main>
    </div>
  )
}

export default App
