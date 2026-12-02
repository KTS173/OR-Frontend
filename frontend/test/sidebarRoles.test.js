import test from 'node:test'
import assert from 'node:assert/strict'
import { sidebarPathsForRole, loginLandingPath } from '../src/utils/sidebarRoles.js'

test('OPD and IPD each see exactly their queue and four shared menus', () => {
  for (const role of ['OPD', 'IPD']) {
    assert.deepEqual(sidebarPathsForRole(role), [`/${role.toLowerCase()}-queue`, '/my-follow-ups', '/calendar', '/history', '/notifications'])
    assert.equal(loginLandingPath(role), `/${role.toLowerCase()}-queue`)
  }
})
test('OR, IC and ADMIN see all sidebar groups', () => {
  for (const role of ['OR', 'IC', 'ADMIN']) assert.equal(sidebarPathsForRole(role), null)
})
