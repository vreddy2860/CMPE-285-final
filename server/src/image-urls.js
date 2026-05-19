/** @param {number} id Pexels photo id */
export const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=780&h=1040&fit=crop`;

/** @param {number} id placedog.net stable id */
export const placedog = (id) => `https://placedog.net/780/1040?id=${id}`;
