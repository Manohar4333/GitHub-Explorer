import React, { useState, useRef } from 'react'
import axios from 'axios'
import './App.css'

const App = () => {


  const [username, setUsername] = useState("");
  const [userInfo, setUserInfo] = useState();
  const [repos, setRepos] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [empty, setEmpty] = useState(false);
  const debounceRef = useRef();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    fetchUserAndRepos(username);
  };

  const fetchUserAndRepos = async (user) => {
    setLoading(true);
    setError("");
    setEmpty(false);
    setUserInfo(undefined);
    setRepos(undefined);
    try {
      const response = await axios.get('https://api.github.com/users/' + user);
      const repoResponse = await axios.get('https://api.github.com/users/' + user + '/repos');
      setUserInfo(response.data);
      setRepos(repoResponse.data);
      if (!response.data || (repoResponse.data && repoResponse.data.length === 0)) {
        setEmpty(true);
      }
    } catch (err) {
      setError("User not found or API error.");
    } finally {
      setLoading(false);
    }
  };

  // Debounced search
  const handleInputChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    setError("");
    setEmpty(false);
    setUserInfo(undefined);
    setRepos(undefined);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (value.trim() === "") return;
    debounceRef.current = setTimeout(() => {
      fetchUserAndRepos(value);
    }, 400); // 400ms debounce
  };


  return (
    <div>
      <div className="container">
        <h1 className='heading'>GitHub Explorer</h1>
        <form className='formCard' onSubmit={handleFormSubmit}>
          <input type="text" placeholder='User Name' value={username} onChange={handleInputChange} />
          <button type="submit">Search</button>
        </form>
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {empty && <div className="empty">No user or repositories found.</div>}
        {userInfo && !loading && !error && (
        <div className="userDetailCard">
          <div className="userDetailBody">
            <p className="name">{userInfo.name}</p>
            <em className="username">{userInfo.login}</em>
            <div className='follow'>
              <p>Followers:{userInfo.followers}</p>
              <p>Following:{userInfo.following}</p>
            </div>
            

            <div className='prof'>
              <p>{userInfo.company}</p>
              <p>{userInfo.bio}</p>

            </div>

            <h1 className="heading">Repositories</h1>
            <div className='reposContainer'>
              {
                repos && repos.length > 0 ? (
                  repos.map(repo => (
                    <div className='repos' key={repo.id}>
                      <div className='repo-name'><strong>{repo.name}</strong></div>
                      <div className='repo-desc'>{repo.description || <em>No description</em>}</div>
                      <div className='repo-stats'>
                        ⭐ {repo.stargazers_count} &nbsp;|&nbsp; 🍴 {repo.forks_count}
                        {repo.language && <> &nbsp;|&nbsp; <span className='repo-lang'>{repo.language}</span></>}
                      </div>
                    </div>
                  ))
                ) : <div>No repositories found.</div>
              }
            </div>
          </div>
          <div className="userImage">
              <img src={userInfo.avatar_url} alt="" />
              
            </div>
        </div>
        )}
      </div>
    </div>
  )
}

export default App
