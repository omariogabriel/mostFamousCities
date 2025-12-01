import express from "express"
import cities from "./cities.js"


const app = express()

// app.get('/cities', (req, res) => {
//     let citiesNewArray = [...cities]
//     const nameCity = req.query.search
//     const cityFilter = citiesNewArray.filter(c => c.name.toLowerCase().includes(nameCity.toLowerCase()))

//     const result = nameCity ? cityFilter : cities

//     if(result.length > 0) {
//         res.json(result)
//     } else {
//         res.status(404).send({'erro': 'Nenhuma cidade encontrada'})
//     }

// })

app.get('/cities', (req, res) => {
    const {search , country} = req.query

    let newCities = [...cities]

    if (search || country) {

        if(search) {
            newCities = newCities.filter(city => city.name.toLowerCase().includes(search.toLowerCase()))

        }

        if(country) {
            newCities = newCities.filter(countries => countries.country.toLowerCase().includes(country.toLowerCase()))
        }

        if(newCities.length > 0) {
            res.json(newCities)

        } else {
            res.status(404).send({'erro': 'Nenhuma cidade ou país encontrado'})
        }

    } else {
        res.json(newCities)
    }

    
})

app.get('/cities/:idCities', (req, res) => {
    const idCity = parseInt(req.params.idCities)
    const idCityFilter = cities.find( city => city.id === idCity)

    res.json(idCityFilter)
})

app.listen(8080, (req, res) => {
    console.log('online')
})