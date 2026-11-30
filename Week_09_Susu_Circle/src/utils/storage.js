function isValidMember(member) {
  return (
    member !== null &&
    typeof member === 'object' &&
    typeof member.name === 'string' &&
    typeof member.paid === 'boolean' &&
    member.id !== undefined
  )
}

function isValidContribution(contribution) {
  return (
    contribution !== null &&
    typeof contribution === 'object' &&
    typeof contribution.id === 'number' &&
    typeof contribution.memberName === 'string' &&
    typeof contribution.amount === 'number' &&
    typeof contribution.date === 'string'
  )
}

// startDate and contributions are optional, so data saved by earlier versions still loads.
export function isValidGroup(group) {
  return (
    group !== null &&
    typeof group === 'object' &&
    group.id !== undefined &&
    typeof group.name === 'string' &&
    typeof group.amount === 'number' &&
    typeof group.frequency === 'string' &&
    (group.startDate === undefined || typeof group.startDate === 'string') &&
    Array.isArray(group.members) &&
    group.members.every(isValidMember) &&
    (group.contributions === undefined ||
      (Array.isArray(group.contributions) && group.contributions.every(isValidContribution)))
  )
}

export function isValidGroups(data) {
  return Array.isArray(data) && data.every(isValidGroup)
}

// Fills in the optional fields so the rest of the app can rely on them.
export function normaliseGroups(groups) {
  return groups.map((group) => ({
    ...group,
    startDate: group.startDate ?? '',
    contributions: group.contributions ?? [],
  }))
}

// Checks data that was fetched (or saved) and fills in the optional fields.
// Throws an Error when the data is not in the expected format.
export function parseGroups(data) {
  if (!isValidGroups(data)) {
    throw new Error('The groups file is not in the expected format.')
  }
  return normaliseGroups(data)
}
