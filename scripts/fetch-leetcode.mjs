import { readFile, rename, writeFile } from 'node:fs/promises'

const file = new URL('../src/data/leetcode.json', import.meta.url)
const buildOnly = process.argv.includes('--build')
const destination = buildOnly ? new URL('../src/data/leetcode.build.json', import.meta.url) : file
const temporary = new URL(destination.href + '.local')
const year = new Date().getUTCFullYear()
const count = value => Number.isSafeInteger(value) && value >= 0

try {
  const response = await fetch('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', referer: 'https://leetcode.com/u/cowspump/' },
    signal: AbortSignal.timeout(5000),
    body: JSON.stringify({
      variables: { username: 'cowspump', previous: year - 1, current: year },
      query: `query Portfolio($username: String!, $previous: Int!, $current: Int!) {
        matchedUser(username: $username) {
          submissionCalendar
          previous: userCalendar(year: $previous) { submissionCalendar }
          current: userCalendar(year: $current) { submissionCalendar }
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
      }`,
    }),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const { data, errors } = await response.json()
  const user = data?.matchedUser
  if (errors?.length || typeof user?.submissionCalendar !== 'string') throw new Error('Missing public profile data')
  function parseCalendar(value) {
    const calendar = JSON.parse(value)
    if (!calendar || typeof calendar !== 'object' || Array.isArray(calendar) ||
        !Object.entries(calendar).every(([timestamp, value]) => /^\d{9,10}$/.test(timestamp) && count(value))) {
      throw new Error('Invalid submission calendar')
    }
    return calendar
  }
  const calendar = {
    ...parseCalendar(user.submissionCalendar),
    ...parseCalendar(user.previous?.submissionCalendar),
    ...parseCalendar(user.current?.submissionCalendar),
  }
  const solved = Object.fromEntries(['All', 'Easy', 'Medium', 'Hard'].map(difficulty => [
    difficulty.toLowerCase(),
    user.submitStatsGlobal?.acSubmissionNum?.find(row => row.difficulty === difficulty)?.count,
  ]))
  if (!Object.values(solved).every(count)) throw new Error('Incomplete solved counts')
  const previous = JSON.parse(await readFile(file, 'utf8'))
  const snapshot = { updatedAt: new Date().toISOString(), solved, calendar, solvedThisYear: previous.solvedThisYear ?? null }
  await writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n')
  await rename(temporary, destination)
  console.log('LeetCode snapshot updated')
} catch (error) {
  console.warn(`LeetCode snapshot retained: ${error instanceof Error ? error.message : 'Unavailable'}`)
}
