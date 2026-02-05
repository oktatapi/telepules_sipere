import City from '../models/city.js'

const CityController = {
    async index(req, res) {
        try {
            await CityController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const cities = await City.findAll()
        res.status(200)
        res.json({
            success: true,
            data: cities
        })
    },
    async show(req, res) {
        try {
            await CityController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const city = await City.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: city
        })
    },
    async store(req, res) {
        try {
            await CityController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        const city = await City.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: city
        })
    },
    async update(req, res) {
        try {
            await CityController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await City.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const city = await City.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: city
        })
    },
    async destroy(req, res) {
        try {
            await CityController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const city = await City.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: city
        })
    }
}

export default CityController
