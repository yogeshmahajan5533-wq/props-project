import React from 'react'
import Card from './components/card'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "full time",
    tag2: "junior level",
    pay: 55,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logodix.com/logo/442091.png",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Engineer",
    tag1: "full time",
    tag2: "senior level",
    pay: 80,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "full time",
    tag2: "junior level",
    pay: 60,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.citypng.com/public/uploads/preview/facebook-meta-logo-icon-hd-png-701751694777703xqxtpvbu9q.png",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "full time",
    tag2: "mid level",
    pay: 70,
    location: "Remote"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Full Stack Engineer",
    tag1: "full time",
    tag2: "senior level",
    pay: 95,
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://toppng.com/uploads/preview/microsoft-logo-png-hd-11660471230b6nd5n6huh.png",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "full time",
    tag2: "mid level",
    pay: 75,
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvkRmsL7mAkXKS19fL0lQAMsck4AjD1WZy4Q&s",
    companyName: "NVIDIA",
    datePosted: "1 day ago",
    post: "AI Engineer",
    tag1: "full time",
    tag2: "senior level",
    pay: 90,
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark-Black-Logo.wine.svg",
    companyName: "Tesla",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "full time",
    tag2: "junior level",
    pay: 65,
    location: "Austin, USA"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Uber",
    datePosted: "5 days ago",
    post: "Backend Engineer",
    tag1: "contract",
    tag2: "mid level",
    pay: 68,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/S4RCYGnUuCzn0eBmRRBNX7QyAyjyw4gbT6VV06AIq1E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGhlcml2ZXIuYXNp/YS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/MC8wMS9wbmdrZXku/Y29tLWFpcmJuYi1s/b2dvLXBuZy02MDU5/NjcucG5n",
    companyName: "Airbnb",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "part time",
    tag2: "senior level",
    pay: 72,
    location: "Remote"
  }
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
        return <div key="idx"> <Card company={elem.companyName} brandLogo={elem.brandLogo} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/></div>
      }

      )}
    </div>
  
  )
}

export default App
