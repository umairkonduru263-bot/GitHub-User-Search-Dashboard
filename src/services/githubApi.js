import axios from 'axios';

const BASE_URL = 'https://api.github.com/users';

export const fetchUserData = async (username) => {
  const response = await axios.get(`${BASE_URL}/${username}`);
  return response.data;
};

export const fetchUserRepos = async (username) => {
  const response = await axios.get(`${BASE_URL}/${username}/repos?per_page=100`);
  return response.data;
};
