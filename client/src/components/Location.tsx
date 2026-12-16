import {useQuery} from '@tanstack/react-query'

interface Cities{
    city_name:string
}
function Location() {
    const {data, isLoading} = useQuery({
        queryKey:['locations'],
        queryFn:()=>
            fetch('http://localhost:3000/api/locations/get-locations/').then((res)=>res.json())
    })
  return (
    <>
        {
            isLoading && <p>Locations are loading. Please wait a moment...</p>
        }
        <ul>
            {
                data.map((location:Cities)=>(
                    <li>
                        <p>{location.city_name}</p>
                    </li>
                ))
            }
        </ul>
    </>
  )
}

export default Location