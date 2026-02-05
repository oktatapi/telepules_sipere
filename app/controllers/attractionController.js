import Attraction from '../models/attraction.js'

const AttractionController = {
    async index(req, res) {
        try {
            await AttractionController.tryIndex(req, res)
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
        const attractions = await Attraction.findAll()
        res.status(200)
        res.json({
            success: true,
            data: attractions
        })
    },
    async show(req, res) {
        try {
            await AttractionController.tryShow(req, res)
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
        const attraction = await Attraction.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: attraction
        })
    },
    async store(req, res) {
        try {
            await AttractionController.tryStore(req, res)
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
        const attraction = await Attraction.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: attraction
        })
    },
    async update(req, res) {
        try {
            await AttractionController.tryUpdate(req, res)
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
        const recordNumber = await Attraction.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const attraction = await Attraction.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: attraction
        })
    },
    async destroy(req, res) {
        try {
            await AttractionController.tryDestroy(req, res)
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
        const attraction = await Attraction.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: attraction
        })
    }
}

export default AttractionController
