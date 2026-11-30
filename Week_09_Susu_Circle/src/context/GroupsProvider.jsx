import GroupsContext from './GroupsContext'
import useFetch from '../hooks/useFetch'
import useLocalStorage from '../hooks/useLocalStorage'
import { isValidGroups, normaliseGroups, parseGroups } from '../utils/storage'

const STORAGE_KEY = 'susu-circle-groups'
const GROUPS_URL = `${import.meta.env.BASE_URL}groups.json`

export function GroupsProvider({ children }) {
  // Saved changes win. The starter groups are only fetched when nothing is saved.
  const [saved, saveGroups, clearSavedGroups] = useLocalStorage(STORAGE_KEY, null, {
    isValid: isValidGroups,
    transform: normaliseGroups,
  })
  const starter = useFetch(GROUPS_URL, { enabled: saved === null, parse: parseGroups })

  const groups = saved ?? starter.data ?? []
  const status = saved !== null ? 'ready' : starter.status === 'idle' ? 'loading' : starter.status // 'loading' | 'error' | 'ready'
  const error = saved !== null ? '' : starter.error

  function resetToSampleData() {
    clearSavedGroups()
    starter.refetch()
  }

  // Every change builds a new array (map, filter, spread), then saves it and puts it in state.
  function updateGroup(groupId, update) {
    saveGroups(groups.map((group) => (group.id === groupId ? update(group) : group)))
  }

  // Adds a new, empty group and returns its id so the form can open its page.
  function createGroup({ name, amount, frequency, startDate }) {
    const newId = Math.max(0, ...groups.map((group) => group.id)) + 1
    const newGroup = { id: newId, name, amount, frequency, startDate, members: [], contributions: [] }
    saveGroups([...groups, newGroup])
    return newId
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

  // Logs the contribution and marks that member as paid.
  function recordContribution(groupId, { memberId, memberName, amount, date }) {
    updateGroup(groupId, (group) => {
      const nextId = Math.max(0, ...group.contributions.map((item) => item.id)) + 1
      return {
        ...group,
        contributions: [...group.contributions, { id: nextId, memberId, memberName, amount, date }],
        members: group.members.map((member) =>
          member.id === memberId ? { ...member, paid: true } : member,
        ),
      }
    })
  }

  const value = {
    groups,
    status,
    error,
    retry: starter.refetch,
    resetToSampleData,
    createGroup,
    togglePaid,
    addMember,
    removeMember,
    recordContribution,
  }

  return <GroupsContext.Provider value={value}>{children}</GroupsContext.Provider>
}
