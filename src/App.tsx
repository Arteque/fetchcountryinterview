import { useRef, useEffect } from "react"
interface CountryItemProps extends React.HTMLProps<HTMLDivElement>{
country:{
    name:string;
    common:string;
  }
}

const CountryItem = ({country, ...props}:CountryItemProps) => {
  return <article {...props}>
    <h3>{country?.name}</h3>
  </article>
}


const CountriesList = () => {
  const countryRef = useRef([])
  
  useEffect(() => {
    const fetchCountries = async () => {
      const data = await fetch("")
      const response = await data.json()
      countryRef.current = response 
    } 

    fetchCountries()
  },[])

  return (
    countryRef.current && countryRef.current.length  && (
      <CountryItem country={countryRef.current} />
    )
  )

}

const App = () => {

  return <>
  test
  </>
}

export default App