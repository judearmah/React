import { useContext } from 'react'
import GroupsContext from '../context/GroupsContext'

// Any component can call useGroups() to reach the groups and the functions that change them.
function useGroups() {
  const context = useContext(GroupsContext)
  if (context === null) {
    throw new Error('useGroups must be used inside a <GroupsProvider>. Wrap your app in <GroupsProvider>.')
  }
  return context
}

export default useGroups
