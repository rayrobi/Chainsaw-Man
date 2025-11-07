import {useState} from "react";

import React from 'react'

const ListRender = () => {
    const [lista] = useState(["Denji","Reze","Aki","Power"]);

    const [users] = useState ([
        {id:90896, nome:"Denji", idade: 16},
        {id:90897, nome:"Reze", idade: 16},
        {id:90898, nome:"Aki", idade: 19},
        {id:90899, nome:"Power", idade: 17}
    ])

  return (
    <div>
      <ul>
        {lista.map((item, i) => (
            <li key={i}>{item}</li>
        ))}
      </ul>

      <ul>
          {users.map((user) => (
            <li key={user.id}>{user.nome} - {user.idade}</li>
          ))}
      </ul>

    </div>
  )
}

export default ListRender
