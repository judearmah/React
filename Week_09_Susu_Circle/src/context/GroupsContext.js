import { createContext } from 'react'

// null means "no provider above this component". useGroups() turns that into a clear error.
const GroupsContext = createContext(null)

export default GroupsContext
