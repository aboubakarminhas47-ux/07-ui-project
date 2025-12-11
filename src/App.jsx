import React from 'react'
import Section1 from './components/Section1/Section1'
import Rightcardcontant from './components/Section1/Rightcardcontant'
import Right from './components/Section1/Right'
import Section2 from './components/Section2/Section2'

const App = () => { 

  const Data =[
    {
      img :'https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAxfHx3b3JraW5nfGVufDB8fDB8fHww',
      title :'Skilled'
      
    },
    {
      img :'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title :'Experienced'
      
    },
    {
      img :'https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title :'Professional'
    },
    {
       img :'https://images.unsplash.com/photo-1571365689578-618663443bd7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title :'Expert'
    },
    {
       img :'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title :'MIddle'
    },
    {
       img :'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title :'profesnal'
    }
  ]

  return (
    <div>
      <Section1 Data={Data} />
      <Section2 />
    </div>
  )
}

export default App