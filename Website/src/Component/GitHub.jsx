import React, { useEffect, useState } from 'react';
function GitHub() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('https://api.github.com/users/shubham-malhan') 
      .then(res => res.json())
      .then(user => setData(user))
       .catch((err) => console.error('Error:', err));;
  }, []);

  return (
    <div>
    
      {data ? (
        <div className="flex flex-1  justify-center items-center mt-7">
           <div>
          <img src={data.avatar_url} alt="avatar" width="60%" />
          </div>
          <div className="font-medium text-xl">
         <h2>GitHub User Info</h2>
          <p>Name: {data.name}</p>
          <p>Username: {data.login}</p>
          <p>Followers: {data.followers}</p>
        </div>
        </div>
      ) : (
        <p>Loading..</p>
      )}
    </div>
  );
}

export default GitHub;
