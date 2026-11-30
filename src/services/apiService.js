
import axiosService from '../api/axiosService'

// ITEMS

export const getAllItemsApi = () =>
  axiosService('GET', '/items')

export const getItemByIdApi = (id) =>
  axiosService('GET', `/items/${id}`)

export const addItemApi = (itemData) =>
  axiosService('POST', '/items', itemData)

export const updateItemApi = (id, itemData) =>
  axiosService('PATCH', `/items/${id}`, itemData)

export const deleteItemApi = (id) =>
  axiosService('DELETE', `/items/${id}`)


// USERS

export const getUserByEmailApi = (email) =>
  axiosService('GET', `/users?email=${encodeURIComponent(email)}`)

export const getAllUsersApi = () =>
  axiosService('GET', '/users')

export const registerUserApi = (userData) =>
  axiosService('POST', '/users', userData)


// BORROWING REQUESTS

export const getAllRequestsApi = () =>
  axiosService('GET', '/requests')

export const getRequestsByBorrowerApi = (email) =>
  axiosService('GET', `/requests?borrowerEmail=${encodeURIComponent(email)}`)

export const getRequestsByOwnerApi = (email) =>
  axiosService('GET', `/requests?ownerEmail=${encodeURIComponent(email)}`)

export const addRequestApi = (requestData) =>
  axiosService('POST', '/requests', requestData)

export const updateRequestApi = (id, requestData) =>
  axiosService('PATCH', `/requests/${id}`, requestData)

export const deleteRequestApi = (id) =>
  axiosService('DELETE', `/requests/${id}`)


// ACTIVITIES - Used by Dashboard Recent Activity Feed

export const getActivitiesByUserApi = (email) =>
  axiosService('GET', `/activities?userEmail=${encodeURIComponent(email)}`)

export const addActivityApi = (activityData) =>
  axiosService('POST', '/activities', activityData)
