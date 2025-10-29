import Card from './components/Card/Card'
const App = () => {

  const industry = [
    {company: "Amazon",
      job: "Frontend developer",
      salary: 12
    },
    {company: "Tesla",
       job: "Web designer",
       salary: 18
    },
    {company: "Meta",
      job: "UI UX",
      salary: 20
    },
    {company: "Microsoft",
      job: "Mern stack dev",
      salary: 24
    },
    {company: "Google",
      job: "Backend developer",
      salary: 32
    },
    {company: "Apple",
      job: "Programer",
      salary: 28
    }
  ]
     return(
      <div className="parent">
        {industry.map((elem)=>(
        <Card name = {elem.company} job = {elem.job} salary = {elem.salary} />
         
        ))}
      </div>
     )
  
}

export default App
      