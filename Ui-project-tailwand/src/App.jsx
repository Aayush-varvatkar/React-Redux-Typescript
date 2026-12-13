import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'
import Navbar from './Components/Navbar/Navbar'

const App = () => {
  const user = [
    {
      img: 'https://i.pinimg.com/736x/c7/20/e1/c720e1605f461ec104fff37c95ddb711.jpg',
      intro: '',
      color: 'blue',
      tag: 'Sipervised'
    },
    {
      img: 'https://i.pinimg.com/1200x/09/8f/8c/098f8c92fa8d2aa6c325a0388e1a53cf.jpg',
      intro: '',
      color: 'Amber',
      tag: 'Hadworker'
    },
    {
      img: 'https://i.pinimg.com/1200x/a6/82/80/a682805aeb6d093163f8e355530d21c4.jpg',
      intro: '',
      color: 'green',
      tag: 'Relation'
    },
    {
      img: 'https://i.pinimg.com/736x/85/cc/fe/85ccfe9755120fae15ed80a01037bf04.jpg',
      intro: '',
      color: 'orange',
      tag: 'IDK who'
    },
    {
      img: 'https://i.pinimg.com/736x/51/fe/49/51fe4985b301e6667b5dbc455d278147.jpg',
      intro: '',
      color: 'purple',
      tag: 'Hiring'
    },
    {
      img: 'https://i.pinimg.com/736x/07/33/ef/0733ef1ffbe4227912791a446b2b8329.jpg',
      intro: '',
      color: 'Rose',
      tag: 'BOSS'
    }
  ]


  return (
    <div>
      <Navbar />
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App