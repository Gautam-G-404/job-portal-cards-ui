import Card from './components/Card'
const App = () => {
    const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    name: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$68/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/apple",
    name: "Apple",
    datePosted: "5 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$92/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/meta",
    name: "Meta",
    datePosted: "1 week ago",
    post: "React Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
    name: "Amazon",
    datePosted: "10 days ago",
    post: "Software Development Engineer I",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Cloud Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/netflix",
    name: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    name: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$84/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg",
    name: "Adobe",
    datePosted: "4 weeks ago",
    post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://cdn.simpleicons.org/uber",
    name: "Uber",
    datePosted: "6 days ago",
    post: "Mobile Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    name: "OpenAI",
    datePosted: "10 weeks ago",
    post: "AI Platform Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India",
  },
];
  return (
    <div id='parent' className="min-h-screen w-screen flex flex-wrap gap-15 bg-black p-5 items-start justify-center">
      {jobOpenings.map(function(elem, index)
      {
        return <div key={ index}>
          <Card brand={elem.brandLogo} company={elem.name} datePosted={elem.datePosted} jobRole={elem.post} type={elem.tag1} level={elem.tag2} pay={elem.pay} location={elem.location}/>
          </div>
      })}
    </div>
  );
};

export default App;
