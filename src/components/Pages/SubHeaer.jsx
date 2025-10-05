import React from 'react'

function SubHeaer({pors}) {
    console.log(pors)
  return (
   <header>
    <h1>{pors.header}</h1>
    <p>{pors.desc}</p>
  </header>
  )
}

export default SubHeaer