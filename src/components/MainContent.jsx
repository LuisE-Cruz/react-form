import { useState } from "react"

export default function MainContent() {

    const articles = ['Venus', 'Earth', 'Mars', 'Saturn']

    const [planetAdd, setPlanetAdd] = useState('')
    const [planet, setPlanet] = useState(articles)


    function handleList(e) {
        e.preventDefault()
        if (planetAdd.length > 2) {

            setPlanet([planetAdd, ...planet]);
            setPlanetAdd('')

        }
        else {
            alert('type more than 3 letter')
        }
    }

    function removePlanet(i) {
        const filteredList = planet.filter((planet, index) => index != i)
        setPlanet(filteredList)
    }

    return (
        <>
            <section className="container">
                <h1>The Milky way</h1>
                <form action="" onSubmit={handleList}>
                    <input type="text" placeholder="Type a planet" value={planetAdd} onChange={e => setPlanetAdd(e.target.value)} />
                    <button type="submit">Add</button>
                </form>

                <hr />

                <ul>
                    {planet.map((planet, index) => (
                        <>
                            <li key={index} className="list-space">

                                {planet}

                                <button onClick={() => removePlanet(index)}>x</button>
                            </li>
                            <hr />
                        </>

                    ))}

                </ul>

            </section>

        </>
    )
}